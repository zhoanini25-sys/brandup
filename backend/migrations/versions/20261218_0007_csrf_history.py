"""Retain a bounded CSRF history for concurrent browser session refreshes.

Revision ID: 20261218_0007
Revises: 20261218_0006
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0007"
down_revision = "20261218_0006"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("auth_sessions", sa.Column("csrf_token_history", sa.JSON(), nullable=True))


def downgrade() -> None:
    op.drop_column("auth_sessions", "csrf_token_history")
