"""Workspace-scoped AI provider profiles and encrypted credential records.

Revision ID: 20261218_0005
Revises: 20261218_0004
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0005"
down_revision = "20261218_0004"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "workspace_secrets",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("ciphertext", sa.String(length=8192), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("id", "workspace_id", name="uq_workspace_secrets_id_workspace"),
    )
    op.create_index("ix_workspace_secrets_workspace", "workspace_secrets", ["workspace_id"])
    op.create_table(
        "ai_provider_profiles",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("display_name", sa.String(length=120), nullable=False),
        sa.Column("provider", sa.String(length=24), nullable=False),
        sa.Column("model", sa.String(length=128), nullable=False),
        sa.Column("base_url", sa.String(length=500), nullable=False),
        sa.Column("secret_ref", sa.String(length=36), nullable=True),
        sa.Column("is_default", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("is_enabled", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("provider IN ('gemini','qwen','deepseek')", name="ck_ai_provider_profiles_provider"),
        sa.UniqueConstraint("id", "workspace_id", name="uq_ai_provider_profiles_id_workspace"),
        sa.ForeignKeyConstraint(
            ["secret_ref", "workspace_id"],
            ["workspace_secrets.id", "workspace_secrets.workspace_id"],
            ondelete="RESTRICT",
            name="fk_ai_provider_profiles_secret_workspace",
        ),
    )
    op.create_index("ix_ai_provider_profiles_workspace", "ai_provider_profiles", ["workspace_id"])
    op.create_index(
        "uq_ai_provider_profiles_one_default", "ai_provider_profiles", ["workspace_id"],
        unique=True,
        postgresql_where=sa.text("is_default IS TRUE AND is_enabled IS TRUE"),
        sqlite_where=sa.text("is_default = 1 AND is_enabled = 1"),
    )


def downgrade() -> None:
    op.drop_index("uq_ai_provider_profiles_one_default", table_name="ai_provider_profiles")
    op.drop_index("ix_ai_provider_profiles_workspace", table_name="ai_provider_profiles")
    op.drop_table("ai_provider_profiles")
    op.drop_index("ix_workspace_secrets_workspace", table_name="workspace_secrets")
    op.drop_table("workspace_secrets")
