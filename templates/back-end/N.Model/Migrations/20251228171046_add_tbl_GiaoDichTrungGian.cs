using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class add_tbl_GiaoDichTrungGian : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "GiaoDichTrungGian",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    MaGiaoDich = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TenBenMua = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UidBenMua = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FacebookBenMua = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TenBenBan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UidBenBan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FacebookBenBan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TenNganHang = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SoTaiKhoan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ChuTaiKhoan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SoTien = table.Column<int>(type: "int", nullable: true),
                    PhiTrungGian = table.Column<int>(type: "int", nullable: true),
                    TongTien = table.Column<int>(type: "int", nullable: true),
                    NoiDungChuyenKhoan = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GhiChu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TrangThaiGiaoDich = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedBy = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedBy = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UpdatedId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    IsDeleted = table.Column<bool>(type: "bit", nullable: false),
                    DeletedDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DeletedId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GiaoDichTrungGian", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "GiaoDichTrungGian");
        }
    }
}