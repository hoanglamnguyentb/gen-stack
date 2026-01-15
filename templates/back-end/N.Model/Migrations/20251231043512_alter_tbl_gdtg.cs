using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class alter_tbl_gdtg : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AssociatedPageIdBenBan",
                table: "GiaoDichTrungGian",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "AssociatedPageIdBenMua",
                table: "GiaoDichTrungGian",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "AvatarBenBan",
                table: "GiaoDichTrungGian",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "AvatarBenMua",
                table: "GiaoDichTrungGian",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AssociatedPageIdBenBan",
                table: "GiaoDichTrungGian");

            migrationBuilder.DropColumn(
                name: "AssociatedPageIdBenMua",
                table: "GiaoDichTrungGian");

            migrationBuilder.DropColumn(
                name: "AvatarBenBan",
                table: "GiaoDichTrungGian");

            migrationBuilder.DropColumn(
                name: "AvatarBenMua",
                table: "GiaoDichTrungGian");
        }
    }
}
