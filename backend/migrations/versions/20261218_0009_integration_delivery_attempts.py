"""Persist a minimal, secret-free history for every connector delivery attempt.

Revision ID: 20261218_0009
Revises: 20261218_0008
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0009"
down_revision = "20261218_0008"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "integration_delivery_attempts",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("workspace_id", sa.String(36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("delivery_id", sa.String(36), nullable=False),
        sa.Column("attempt_number", sa.Integer(), nullable=False),
        sa.Column("status", sa.String(24), nullable=False),
        sa.Column("provider_status", sa.Integer()),
        sa.Column("error_code", sa.String(80)),
        sa.Column("remote_id", sa.String(200)),
        sa.Column("duration_ms", sa.Integer()),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("finished_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("status IN ('sent','retrying','dead_letter')", name="ck_integration_delivery_attempt_status"),
        sa.UniqueConstraint("delivery_id", "attempt_number", name="uq_integration_delivery_attempt_number"),
        sa.ForeignKeyConstraint(["delivery_id", "workspace_id"], ["integration_deliveries.id", "integration_deliveries.workspace_id"], ondelete="CASCADE", name="fk_integration_delivery_attempt_delivery"),
    )
    op.create_index("ix_integration_delivery_attempts_workspace_started", "integration_delivery_attempts", ["workspace_id", "started_at"])


def downgrade() -> None:
    op.drop_index("ix_integration_delivery_attempts_workspace_started", table_name="integration_delivery_attempts")
    op.drop_table("integration_delivery_attempts")
