using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class alter_tbl_DonHang_2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "TrangThaiThanhToan",
                table: "LogGiaoDich",
                newName: "NoiDung");

            migrationBuilder.AddColumn<string>(
                name: "HanhDong",
                table: "LogGiaoDich",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "QrUrl",
                table: "GiaoDichTrungGian",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "QrUrl",
                table: "DonHang",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "HanhDong",
                table: "LogGiaoDich");

            migrationBuilder.DropColumn(
                name: "QrUrl",
                table: "GiaoDichTrungGian");

            migrationBuilder.DropColumn(
                name: "QrUrl",
                table: "DonHang");

            migrationBuilder.RenameColumn(
                name: "NoiDung",
                table: "LogGiaoDich",
                newName: "TrangThaiThanhToan");
        }
    }
}
