"""Human approval records for the deterministic demo action.

Revision ID: 20261218_0004
Revises: 20261218_0003
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0004"
down_revision = "20261218_0003"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "agent_approvals",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("requested_by_user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("decided_by_user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("tool_id", sa.String(length=120), nullable=False),
        sa.Column("tool_version", sa.String(length=40), nullable=False),
        sa.Column("title", sa.String(length=300), nullable=False),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="pending"),
        sa.Column("arguments", sa.JSON(), nullable=False),
        sa.Column("arguments_digest", sa.String(length=64), nullable=False),
        sa.Column("decision_comment", sa.String(length=2000), nullable=True),
        sa.Column("execution_result", sa.JSON(), nullable=True),
        sa.Column("idempotency_key", sa.String(length=200), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("decided_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("executed_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "status IN ('pending','approved','rejected','expired','cancelled','executed','failed')",
            name="ck_agent_approval_status",
        ),
        sa.UniqueConstraint("workspace_id", "idempotency_key", name="uq_agent_approvals_workspace_idempotency"),
    )
    op.create_index("ix_agent_approvals_workspace_created", "agent_approvals", ["workspace_id", "created_at"])
    op.create_index("ix_agent_approvals_workspace_status", "agent_approvals", ["workspace_id", "status", "created_at"])


def downgrade() -> None:
    op.drop_index("ix_agent_approvals_workspace_status", table_name="agent_approvals")
    op.drop_index("ix_agent_approvals_workspace_created", table_name="agent_approvals")
    op.drop_table("agent_approvals")
