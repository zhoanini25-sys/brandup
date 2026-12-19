"""Durable, tenant-scoped third-party integration control plane.

Revision ID: 20261218_0008
Revises: 20261218_0007
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0008"
down_revision = "20261218_0007"
branch_labels = None
depends_on = None


def upgrade() -> None:
    with op.batch_alter_table("workspace_secrets") as batch:
        batch.alter_column("ciphertext", existing_type=sa.String(length=8192), type_=sa.Text(), existing_nullable=False)

    op.create_table(
        "integration_connections",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("provider_id", sa.String(64), nullable=False),
        sa.Column("label", sa.String(160), nullable=False),
        sa.Column("status", sa.String(24), nullable=False, server_default="pending"),
        sa.Column("auth_type", sa.String(24), nullable=False),
        sa.Column("credential_secret_ref", sa.String(36)),
        sa.Column("webhook_secret_ref", sa.String(36)),
        sa.Column("webhook_id", sa.String(64), unique=True),
        sa.Column("external_account_id", sa.String(200)),
        sa.Column("external_account_name", sa.String(200)),
        sa.Column("granted_scopes", sa.JSON(), nullable=False),
        sa.Column("config", sa.JSON(), nullable=False),
        sa.Column("last_health_check_at", sa.DateTime(timezone=True)),
        sa.Column("last_error_code", sa.String(80)),
        sa.Column("connected_at", sa.DateTime(timezone=True)),
        sa.Column("created_by_user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("status IN ('pending','connected','degraded','error','revoked','disconnected')", name="ck_integration_connection_status"),
        sa.UniqueConstraint("id", "workspace_id", name="uq_integration_connections_id_workspace"),
        sa.ForeignKeyConstraint(["credential_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_connection_credentials"),
        sa.ForeignKeyConstraint(["webhook_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_connection_webhook_secret"),
    )
    op.create_index("ix_integration_connections_workspace_provider", "integration_connections", ["workspace_id", "provider_id", "status"])

    op.create_table(
        "integration_oauth_states",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("provider_id", sa.String(64), nullable=False),
        sa.Column("state_hash", sa.String(64), nullable=False),
        sa.Column("pkce_secret_ref", sa.String(36)),
        sa.Column("redirect_uri", sa.String(1000), nullable=False),
        sa.Column("initiated_by_user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("consumed_at", sa.DateTime(timezone=True)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("state_hash", name="uq_integration_oauth_state_hash"),
        sa.ForeignKeyConstraint(["pkce_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_oauth_pkce_secret"),
    )
    op.create_index("ix_integration_oauth_states_expiry", "integration_oauth_states", ["expires_at", "consumed_at"])

    op.create_table(
        "integration_action_approvals",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("connection_id", sa.String(36), nullable=False),
        sa.Column("requested_by_user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("decided_by_user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="SET NULL")),
        sa.Column("capability", sa.String(100), nullable=False),
        sa.Column("payload_secret_ref", sa.String(36), nullable=False),
        sa.Column("payload_digest", sa.String(64), nullable=False),
        sa.Column("status", sa.String(24), nullable=False, server_default="pending"),
        sa.Column("decision_comment", sa.String(1000)),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("decided_at", sa.DateTime(timezone=True)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("status IN ('pending','approved','rejected','expired','cancelled','queued')", name="ck_integration_action_approval_status"),
        sa.UniqueConstraint("id", "workspace_id", name="uq_integration_action_approvals_id_workspace"),
        sa.ForeignKeyConstraint(["connection_id", "workspace_id"], ["integration_connections.id", "integration_connections.workspace_id"], ondelete="CASCADE", name="fk_integration_action_approval_connection"),
        sa.ForeignKeyConstraint(["payload_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_action_approval_payload"),
    )
    op.create_index("ix_integration_action_approvals_workspace_status", "integration_action_approvals", ["workspace_id", "status", "created_at"])

    op.create_table(
        "integration_deliveries",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("connection_id", sa.String(36), nullable=False),
        sa.Column("approval_id", sa.String(36), nullable=False),
        sa.Column("payload_secret_ref", sa.String(36), nullable=False),
        sa.Column("capability", sa.String(100), nullable=False),
        sa.Column("idempotency_key", sa.String(200), nullable=False),
        sa.Column("status", sa.String(24), nullable=False, server_default="queued"),
        sa.Column("attempt_count", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("available_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("lease_token", sa.String(64)),
        sa.Column("lease_expires_at", sa.DateTime(timezone=True)),
        sa.Column("remote_id", sa.String(200)),
        sa.Column("result_metadata", sa.JSON()),
        sa.Column("last_error_code", sa.String(80)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("sent_at", sa.DateTime(timezone=True)),
        sa.CheckConstraint("status IN ('queued','retrying','sending','sent','dead_letter','cancelled')", name="ck_integration_delivery_status"),
        sa.UniqueConstraint("workspace_id", "idempotency_key", name="uq_integration_delivery_idempotency"),
        sa.UniqueConstraint("approval_id", name="uq_integration_delivery_approval"),
        sa.ForeignKeyConstraint(["connection_id", "workspace_id"], ["integration_connections.id", "integration_connections.workspace_id"], ondelete="CASCADE", name="fk_integration_delivery_connection"),
        sa.ForeignKeyConstraint(["approval_id", "workspace_id"], ["integration_action_approvals.id", "integration_action_approvals.workspace_id"], ondelete="RESTRICT", name="fk_integration_delivery_approval"),
        sa.ForeignKeyConstraint(["payload_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_delivery_payload"),
    )
    op.create_index("ix_integration_deliveries_claim", "integration_deliveries", ["status", "available_at", "lease_expires_at"])
    op.create_index("ix_integration_deliveries_workspace_created", "integration_deliveries", ["workspace_id", "created_at"])

    op.create_table(
        "integration_webhook_events",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("connection_id", sa.String(36), nullable=False),
        sa.Column("provider_event_id", sa.String(240), nullable=False),
        sa.Column("event_type", sa.String(120), nullable=False),
        sa.Column("payload_secret_ref", sa.String(36), nullable=False),
        sa.Column("status", sa.String(24), nullable=False, server_default="received"),
        sa.Column("received_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("processed_at", sa.DateTime(timezone=True)),
        sa.UniqueConstraint("connection_id", "provider_event_id", name="uq_integration_webhook_provider_event"),
        sa.ForeignKeyConstraint(["connection_id", "workspace_id"], ["integration_connections.id", "integration_connections.workspace_id"], ondelete="CASCADE", name="fk_integration_webhook_connection"),
        sa.ForeignKeyConstraint(["payload_secret_ref", "workspace_id"], ["workspace_secrets.id", "workspace_secrets.workspace_id"], ondelete="RESTRICT", name="fk_integration_webhook_payload"),
    )
    op.create_index("ix_integration_webhook_workspace_created", "integration_webhook_events", ["workspace_id", "received_at"])


def downgrade() -> None:
    op.drop_index("ix_integration_webhook_workspace_created", table_name="integration_webhook_events")
    op.drop_table("integration_webhook_events")
    op.drop_index("ix_integration_deliveries_workspace_created", table_name="integration_deliveries")
    op.drop_index("ix_integration_deliveries_claim", table_name="integration_deliveries")
    op.drop_table("integration_deliveries")
    op.drop_index("ix_integration_action_approvals_workspace_status", table_name="integration_action_approvals")
    op.drop_table("integration_action_approvals")
    op.drop_index("ix_integration_oauth_states_expiry", table_name="integration_oauth_states")
    op.drop_table("integration_oauth_states")
    op.drop_index("ix_integration_connections_workspace_provider", table_name="integration_connections")
    op.drop_table("integration_connections")
    with op.batch_alter_table("workspace_secrets") as batch:
        batch.alter_column("ciphertext", existing_type=sa.Text(), type_=sa.String(length=8192), existing_nullable=False)
