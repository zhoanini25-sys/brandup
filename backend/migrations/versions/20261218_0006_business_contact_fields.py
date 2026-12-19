"""Persist business profile email and phone fields.

Revision ID: 20261218_0006
Revises: 20261218_0005
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0006"
down_revision = "20261218_0005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("business_profiles", sa.Column("email", sa.String(length=254), nullable=True))
    op.add_column("business_profiles", sa.Column("phone", sa.String(length=40), nullable=True))


def downgrade() -> None:
    op.drop_column("business_profiles", "phone")
    op.drop_column("business_profiles", "email")
