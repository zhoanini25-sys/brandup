"""Persisted demo Agent runs.

Revision ID: 20261218_0003
Revises: 20261218_0002
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0003"
down_revision = "20261218_0002"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "agent_runs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("actor_user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("title", sa.String(length=300), nullable=False),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="queued"),
        sa.Column("progress", sa.Integer(), nullable=False, server_default=sa.text("0")),
        sa.Column("input_payload", sa.JSON(), nullable=False),
        sa.Column("result", sa.JSON(), nullable=True),
        sa.Column("error", sa.JSON(), nullable=True),
        sa.Column("idempotency_key", sa.String(length=200), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("status IN ('queued','running','waiting_approval','completed','failed','cancelled')", name="ck_agent_run_status"),
        sa.CheckConstraint("progress >= 0 AND progress <= 100", name="ck_agent_run_progress"),
        sa.UniqueConstraint("workspace_id", "idempotency_key", name="uq_agent_runs_workspace_idempotency"),
    )
    op.create_index("ix_agent_runs_workspace_created", "agent_runs", ["workspace_id", "created_at"])


def downgrade() -> None:
    op.drop_index("ix_agent_runs_workspace_created", table_name="agent_runs")
    op.drop_table("agent_runs")
