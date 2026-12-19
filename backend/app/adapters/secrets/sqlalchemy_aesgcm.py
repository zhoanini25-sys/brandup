"""Workspace-bound AES-GCM encryption for provider credentials in the demo.

Production deployments should prefer a managed KMS/secret manager and implement
SecretProvider against it. The application key must be a random high-entropy
secret, stored outside the database and rotated through a planned re-encryption
procedure (not by simply replacing BRANDUP_SECRET_KEY).
"""
from __future__ import annotations

import base64
import hashlib
import os

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

from app.adapters.persistence.sqlalchemy.models import WorkspaceSecretRecord
from app.core.ids import new_id


class SecretVaultError(Exception):
    pass


class SqlAlchemyAesGcmSecretVault:
    def __init__(self, db, master_secret: str):
        if len(master_secret) < 32:
            raise SecretVaultError("A high-entropy BrandUp secret key is required before saving provider credentials.")
        self.db = db
        self._key = hashlib.sha256(b"brandup-provider-vault-v1:" + master_secret.encode("utf-8")).digest()

    @staticmethod
    def _aad(workspace_id: str, secret_id: str) -> bytes:
        return f"brandup:v1:{workspace_id}:{secret_id}".encode("utf-8")

    async def put(self, *, workspace_id: str, value: str, secret_id: str | None = None) -> str:
        if not isinstance(value, str) or not 1 <= len(value.encode("utf-8")) <= 800_000:
            raise SecretVaultError("Encrypted payload must contain 1–800000 UTF-8 bytes.")
        identifier = secret_id or new_id()
        nonce = os.urandom(12)
        encrypted = AESGCM(self._key).encrypt(nonce, value.encode("utf-8"), self._aad(workspace_id, identifier))
        ciphertext = "v1." + base64.urlsafe_b64encode(nonce + encrypted).decode("ascii")
        row = await self.db.get(WorkspaceSecretRecord, identifier)
        if row is not None and row.workspace_id != workspace_id:
            raise SecretVaultError("Secret reference does not belong to this workspace.")
        if row is None:
            row = WorkspaceSecretRecord(id=identifier, workspace_id=workspace_id, ciphertext=ciphertext)
            self.db.add(row)
        else:
            row.ciphertext = ciphertext
        await self.db.flush()
        return identifier

    async def get(self, *, workspace_id: str, secret_ref: str) -> str:
        row = await self.db.get(WorkspaceSecretRecord, secret_ref)
        if row is None or row.workspace_id != workspace_id or not row.ciphertext.startswith("v1."):
            raise SecretVaultError("Provider credential is unavailable.")
        try:
            packed = base64.urlsafe_b64decode(row.ciphertext[3:].encode("ascii"))
            if len(packed) < 29:
                raise ValueError("ciphertext too short")
            plaintext = AESGCM(self._key).decrypt(packed[:12], packed[12:], self._aad(workspace_id, secret_ref))
            return plaintext.decode("utf-8")
        except (InvalidTag, ValueError, UnicodeDecodeError) as exc:
            raise SecretVaultError("Provider credential could not be decrypted. Check the configured vault key.") from exc

    async def delete(self, *, workspace_id: str, secret_ref: str) -> None:
        row = await self.db.get(WorkspaceSecretRecord, secret_ref)
        if row is not None:
            if row.workspace_id != workspace_id:
                raise SecretVaultError("Secret reference does not belong to this workspace.")
            await self.db.delete(row)
