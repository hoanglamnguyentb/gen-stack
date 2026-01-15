using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace N.Model.Migrations
{
    /// <inheritdoc />
    public partial class refactor_appuser : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BusinessId",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "CanBoId",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "DonViId",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "IsSSO",
                table: "AspNetUsers");

            migrationBuilder.AddColumn<decimal>(
                name: "SoDu",
                table: "AspNetUsers",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "SoDu",
                table: "AspNetUsers");

            migrationBuilder.AddColumn<Guid>(
                name: "BusinessId",
                table: "AspNetUsers",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "CanBoId",
                table: "AspNetUsers",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "DonViId",
                table: "AspNetUsers",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsSSO",
                table: "AspNetUsers",
                type: "bit",
                nullable: true);
        }
    }
}