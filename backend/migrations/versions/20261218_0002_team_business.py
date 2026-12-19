"""Team invitations, workspace business profile and locations.

Revision ID: 20261218_0002
Revises: 20261218_0001
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "20261218_0002"
down_revision = "20261218_0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Align the normalized API role with the existing frontend contract.
    with op.batch_alter_table("workspace_memberships") as batch_op:
        batch_op.drop_constraint("ck_membership_role", type_="check")
    op.execute("UPDATE workspace_memberships SET role = 'editor' WHERE role = 'manager'")
    with op.batch_alter_table("workspace_memberships") as batch_op:
        batch_op.create_check_constraint(
            "ck_membership_role", "role IN ('owner','admin','editor','analyst','viewer')"
        )

    op.create_table(
        "workspace_invitations",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("email_normalized", sa.String(length=254), nullable=False),
        sa.Column("role", sa.String(length=24), nullable=False),
        sa.Column("token_hash", sa.String(length=64), nullable=False),
        sa.Column("invited_by_user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("accepted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("revoked_at", sa.DateTime(timezone=True), nullable=True),
        sa.UniqueConstraint("token_hash", name="uq_workspace_invitation_token_hash"),
        sa.CheckConstraint("role IN ('admin','editor','analyst','viewer')", name="ck_invitation_role"),
    )
    op.create_index(
        "ix_invitations_workspace_status", "workspace_invitations",
        ["workspace_id", "accepted_at", "revoked_at", "expires_at"],
    )
    op.create_index(
        "uq_workspace_invitation_pending_email", "workspace_invitations",
        ["workspace_id", "email_normalized"], unique=True,
        postgresql_where=sa.text("accepted_at IS NULL AND revoked_at IS NULL"),
        sqlite_where=sa.text("accepted_at IS NULL AND revoked_at IS NULL"),
    )

    op.create_table(
        "business_profiles",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("workspace_id", sa.String(length=36), sa.ForeignKey("workspaces.id", ondelete="CASCADE"), nullable=False),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("category", sa.String(length=120), nullable=True),
        sa.Column("website", sa.String(length=500), nullable=True),
        sa.Column("timezone", sa.String(length=100), nullable=True),
        sa.Column("description", sa.String(length=2000), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("workspace_id", name="uq_business_profiles_workspace"),
        sa.UniqueConstraint("id", "workspace_id", name="uq_business_profiles_id_workspace"),
    )

    op.create_table(
        "business_locations",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("business_id", sa.String(length=36), nullable=False),
        sa.Column("workspace_id", sa.String(length=36), nullable=False),
        sa.Column("name", sa.String(length=160), nullable=False),
        sa.Column("address_line", sa.String(length=300), nullable=True),
        sa.Column("city", sa.String(length=120), nullable=True),
        sa.Column("region", sa.String(length=120), nullable=True),
        sa.Column("country_code", sa.String(length=2), nullable=True),
        sa.Column("timezone", sa.String(length=100), nullable=True),
        sa.Column("phone", sa.String(length=40), nullable=True),
        sa.Column("website", sa.String(length=500), nullable=True),
        sa.Column("is_primary", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(
            ["business_id", "workspace_id"],
            ["business_profiles.id", "business_profiles.workspace_id"],
            ondelete="CASCADE", name="fk_business_locations_business_workspace",
        ),
    )
    op.create_index(
        "ix_business_locations_workspace_created", "business_locations", ["workspace_id", "created_at"]
    )
    op.create_index(
        "uq_business_locations_primary_per_workspace", "business_locations", ["workspace_id"], unique=True,
        postgresql_where=sa.text("is_primary IS TRUE"),
        sqlite_where=sa.text("is_primary = 1"),
    )


def downgrade() -> None:
    op.drop_index("uq_business_locations_primary_per_workspace", table_name="business_locations")
    op.drop_index("ix_business_locations_workspace_created", table_name="business_locations")
    op.drop_table("business_locations")
    op.drop_table("business_profiles")
    op.drop_index("uq_workspace_invitation_pending_email", table_name="workspace_invitations")
    op.drop_index("ix_invitations_workspace_status", table_name="workspace_invitations")
    op.drop_table("workspace_invitations")
    with op.batch_alter_table("workspace_memberships") as batch_op:
        batch_op.drop_constraint("ck_membership_role", type_="check")
    op.execute("UPDATE workspace_memberships SET role = 'manager' WHERE role = 'editor'")
    with op.batch_alter_table("workspace_memberships") as batch_op:
        batch_op.create_check_constraint(
            "ck_membership_role", "role IN ('owner','admin','manager','analyst','viewer')"
        )
