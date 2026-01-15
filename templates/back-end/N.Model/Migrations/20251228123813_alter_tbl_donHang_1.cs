using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class alter_tbl_donHang_1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "DonHang",
                newName: "NguoiMuaId");

            migrationBuilder.RenameColumn(
                name: "TenNguoiMua",
                table: "DonHang",
                newName: "NguoiMuaTen");

            migrationBuilder.AddColumn<string>(
                name: "NguoiMuaTaiKhoan",
                table: "DonHang",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "NguoiMuaTaiKhoan",
                table: "DonHang");

            migrationBuilder.RenameColumn(
                name: "NguoiMuaTen",
                table: "DonHang",
                newName: "TenNguoiMua");

            migrationBuilder.RenameColumn(
                name: "NguoiMuaId",
                table: "DonHang",
                newName: "UserId");
        }
    }
}