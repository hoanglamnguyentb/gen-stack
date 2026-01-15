using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class alter_tbl_TaiKhoan : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "BattlePass",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "KhuVuc",
                table: "TaiKhoan",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Level",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LevelChienDich",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LevelChienTruong",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "LoaiTaiKhoan",
                table: "TaiKhoan",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "PlatForm",
                table: "TaiKhoan",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Rank",
                table: "TaiKhoan",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "SkinDao",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "SkinSung",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "ThongTinChiTiet",
                table: "TaiKhoan",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Vp",
                table: "TaiKhoan",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BattlePass",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "KhuVuc",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "Level",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "LevelChienDich",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "LevelChienTruong",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "LoaiTaiKhoan",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "PlatForm",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "Rank",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "SkinDao",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "SkinSung",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "ThongTinChiTiet",
                table: "TaiKhoan");

            migrationBuilder.DropColumn(
                name: "Vp",
                table: "TaiKhoan");
        }
    }
}