using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjektZespołówka.Migrations
{
    /// <inheritdoc />
    public partial class Updatee : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "contact_phone",
                table: "Projekty");

            migrationBuilder.DropColumn(
                name: "contact_phone",
                table: "Lokalizacje");

            migrationBuilder.RenameColumn(
                name: "Address",
                table: "Projekty",
                newName: "dane_adresowe");

            migrationBuilder.RenameColumn(
                name: "opis",
                table: "Pomieszczenia",
                newName: "dokumentacja");

            migrationBuilder.AlterColumn<string>(
                name: "dane_adresowe",
                table: "Projekty",
                type: "nvarchar(250)",
                maxLength: 250,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddColumn<string>(
                name: "dane_mailowe",
                table: "Projekty",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "klient",
                table: "Projekty",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "miasto",
                table: "Projekty",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "zdjęcie_pomieszczenia_url",
                table: "Pomieszczenia",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AlterColumn<string>(
                name: "dane_kontaktowe",
                table: "Lokalizacje",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(200)",
                oldMaxLength: 200);

            migrationBuilder.AlterColumn<string>(
                name: "dane_adresowe",
                table: "Lokalizacje",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(250)",
                oldMaxLength: 250);

            migrationBuilder.AddColumn<string>(
                name: "dane_mailowe",
                table: "Lokalizacje",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "miasto",
                table: "Lokalizacje",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "dokumentacja",
                table: "Gniazda",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "dane_mailowe",
                table: "Projekty");

            migrationBuilder.DropColumn(
                name: "klient",
                table: "Projekty");

            migrationBuilder.DropColumn(
                name: "miasto",
                table: "Projekty");

            migrationBuilder.DropColumn(
                name: "zdjęcie_pomieszczenia_url",
                table: "Pomieszczenia");

            migrationBuilder.DropColumn(
                name: "dane_mailowe",
                table: "Lokalizacje");

            migrationBuilder.DropColumn(
                name: "miasto",
                table: "Lokalizacje");

            migrationBuilder.DropColumn(
                name: "dokumentacja",
                table: "Gniazda");

            migrationBuilder.RenameColumn(
                name: "dane_adresowe",
                table: "Projekty",
                newName: "Address");

            migrationBuilder.RenameColumn(
                name: "dokumentacja",
                table: "Pomieszczenia",
                newName: "opis");

            migrationBuilder.AlterColumn<string>(
                name: "Address",
                table: "Projekty",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(250)",
                oldMaxLength: 250);

            migrationBuilder.AddColumn<string>(
                name: "contact_phone",
                table: "Projekty",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AlterColumn<string>(
                name: "dane_kontaktowe",
                table: "Lokalizacje",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(20)",
                oldMaxLength: 20);

            migrationBuilder.AlterColumn<string>(
                name: "dane_adresowe",
                table: "Lokalizacje",
                type: "nvarchar(250)",
                maxLength: 250,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(200)",
                oldMaxLength: 200);

            migrationBuilder.AddColumn<string>(
                name: "contact_phone",
                table: "Lokalizacje",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: false,
                defaultValue: "");
        }
    }
}
