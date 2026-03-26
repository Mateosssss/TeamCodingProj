using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjektZespołówka.Migrations
{
    /// <inheritdoc />
    public partial class InitialMigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Lokalizacje",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    nazwa = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    opis = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    dane_adresowe = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: false),
                    dane_kontaktowe = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    contact_phone = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    data_utworzenia = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Lokalizacje", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "Role",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Role", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Użytkownicy",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    imię_nazwisko = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    rola = table.Column<int>(type: "int", maxLength: 20, nullable: false),
                    data_rejestracji = table.Column<DateTime>(type: "datetime2", nullable: false),
                    refresh_token = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    refresh_token_expiration = table.Column<DateTime>(type: "datetime2", nullable: true),
                    UserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedUserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    email = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NormalizedEmail = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    EmailConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    hasło = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    SecurityStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumberConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    TwoFactorEnabled = table.Column<bool>(type: "bit", nullable: false),
                    LockoutEnd = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true),
                    LockoutEnabled = table.Column<bool>(type: "bit", nullable: false),
                    AccessFailedCount = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Użytkownicy", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "Role_Claims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RoleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Role_Claims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Role_Claims_Role_RoleId",
                        column: x => x.RoleId,
                        principalTable: "Role",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "FileAttachment",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FileName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FileType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Url = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Size = table.Column<long>(type: "bigint", nullable: false),
                    UploadedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UploadedById = table.Column<int>(type: "int", nullable: true),
                    UploadedById1 = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FileAttachment", x => x.Id);
                    table.ForeignKey(
                        name: "FK_FileAttachment_Użytkownicy_UploadedById1",
                        column: x => x.UploadedById1,
                        principalTable: "Użytkownicy",
                        principalColumn: "id");
                });

            migrationBuilder.CreateTable(
                name: "Projekty",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    nazwa = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    opis = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Address = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    contact_phone = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    dane_kontaktowe = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    status_projektu = table.Column<int>(type: "int", maxLength: 20, nullable: false),
                    data_utworzenia = table.Column<DateTime>(type: "datetime2", nullable: false),
                    kierownik_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    inwestor_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    lokalizacja_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Projekty", x => x.id);
                    table.ForeignKey(
                        name: "FK_Projekty_Lokalizacje_lokalizacja_id",
                        column: x => x.lokalizacja_id,
                        principalTable: "Lokalizacje",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Projekty_Użytkownicy_inwestor_id",
                        column: x => x.inwestor_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Projekty_Użytkownicy_kierownik_id",
                        column: x => x.kierownik_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Sesje",
                columns: table => new
                {
                    session_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    user_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DeviceType = table.Column<int>(type: "int", nullable: false),
                    token = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    created_at = table.Column<DateTime>(type: "datetime2", nullable: false),
                    expires_at = table.Column<DateTime>(type: "datetime2", nullable: false),
                    RevokedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sesje", x => x.session_id);
                    table.ForeignKey(
                        name: "FK_Sesje_Użytkownicy_user_id",
                        column: x => x.user_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id");
                });

            migrationBuilder.CreateTable(
                name: "Uwagi",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    typ_encji = table.Column<int>(type: "int", maxLength: 50, nullable: false),
                    encja_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    autor_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    treść = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    status = table.Column<int>(type: "int", maxLength: 20, nullable: false),
                    data_dodania = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Uwagi", x => x.id);
                    table.ForeignKey(
                        name: "FK_Uwagi_Użytkownicy_autor_id",
                        column: x => x.autor_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Użytkownicy_Claims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Użytkownicy_Claims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Użytkownicy_Claims_Użytkownicy_UserId",
                        column: x => x.UserId,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Użytkownicy_Loginy",
                columns: table => new
                {
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderKey = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderDisplayName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Użytkownicy_Loginy", x => new { x.LoginProvider, x.ProviderKey });
                    table.ForeignKey(
                        name: "FK_Użytkownicy_Loginy_Użytkownicy_UserId",
                        column: x => x.UserId,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Użytkownicy_Role",
                columns: table => new
                {
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    RoleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Użytkownicy_Role", x => new { x.UserId, x.RoleId });
                    table.ForeignKey(
                        name: "FK_Użytkownicy_Role_Role_RoleId",
                        column: x => x.RoleId,
                        principalTable: "Role",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Użytkownicy_Role_Użytkownicy_UserId",
                        column: x => x.UserId,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Użytkownicy_Tokeny",
                columns: table => new
                {
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Użytkownicy_Tokeny", x => new { x.UserId, x.LoginProvider, x.Name });
                    table.ForeignKey(
                        name: "FK_Użytkownicy_Tokeny_Użytkownicy_UserId",
                        column: x => x.UserId,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Załączniki",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    typ_encji = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    encja_id = table.Column<int>(type: "int", nullable: false),
                    plik_url = table.Column<Guid>(type: "uniqueidentifier", maxLength: 500, nullable: false),
                    dodane_przez = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    data_dodania = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Załączniki", x => x.id);
                    table.ForeignKey(
                        name: "FK_Załączniki_Użytkownicy_dodane_przez",
                        column: x => x.dodane_przez,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Dokumenty_wykonawcze",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    projekt_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    plik_pdf_url = table.Column<Guid>(type: "uniqueidentifier", maxLength: 500, nullable: false),
                    data_wygenerowania = table.Column<DateTime>(type: "datetime2", nullable: false),
                    odbiorca = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Dokumenty_wykonawcze", x => x.id);
                    table.ForeignKey(
                        name: "FK_Dokumenty_wykonawcze_Projekty_projekt_id",
                        column: x => x.projekt_id,
                        principalTable: "Projekty",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Etapy_prac",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    projekt_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    nazwa = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    opis = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    przypisany_do = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    termin = table.Column<DateTime>(type: "datetime2", nullable: false),
                    status = table.Column<int>(type: "int", maxLength: 30, nullable: false),
                    data_zakończenia = table.Column<DateTime>(type: "datetime2", nullable: true),
                    data_rozpoczęcia = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Etapy_prac", x => x.id);
                    table.ForeignKey(
                        name: "FK_Etapy_prac_Projekty_projekt_id",
                        column: x => x.projekt_id,
                        principalTable: "Projekty",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Etapy_prac_Użytkownicy_przypisany_do",
                        column: x => x.przypisany_do,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Poziomy",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    projekt_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    numer = table.Column<int>(type: "int", nullable: false),
                    oznaczenie_techniczne = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    kat_rodzajKabla = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    nvp = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    plik_rzutu_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    data_dodania = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Poziomy", x => x.id);
                    table.ForeignKey(
                        name: "FK_Poziomy_Projekty_projekt_id",
                        column: x => x.projekt_id,
                        principalTable: "Projekty",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Serwisanci_w_projektach",
                columns: table => new
                {
                    projekt_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    serwisant_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    data_przypisania = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Serwisanci_w_projektach", x => new { x.projekt_id, x.serwisant_id });
                    table.ForeignKey(
                        name: "FK_Serwisanci_w_projektach_Projekty_projekt_id",
                        column: x => x.projekt_id,
                        principalTable: "Projekty",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Serwisanci_w_projektach_Użytkownicy_serwisant_id",
                        column: x => x.serwisant_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Szafy_sieciowe",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    projekt_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    model = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    rozmiar = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    lokalizacja = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    zdjęcie_przód_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    zdjęcie_bok_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    zdjęcie_tył_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    data_montażu = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Szafy_sieciowe", x => x.id);
                    table.ForeignKey(
                        name: "FK_Szafy_sieciowe_Projekty_projekt_id",
                        column: x => x.projekt_id,
                        principalTable: "Projekty",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Pomieszczenia",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    pietro_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    nr_pomieszczenia = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    nazwa_pomieszczenia = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    oznaczenie_techniczne = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    OutletCount = table.Column<int>(type: "int", nullable: false),
                    współrzędne_na_rzucie = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    opis = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    opis_prac_instalacyjnych = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Pomieszczenia", x => x.id);
                    table.ForeignKey(
                        name: "FK_Pomieszczenia_Poziomy_pietro_id",
                        column: x => x.pietro_id,
                        principalTable: "Poziomy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Panele_szaf",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    szafa_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    typ = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    liczba_portów = table.Column<int>(type: "int", nullable: false),
                    pozycja = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Panele_szaf", x => x.id);
                    table.ForeignKey(
                        name: "FK_Panele_szaf_Szafy_sieciowe_szafa_id",
                        column: x => x.szafa_id,
                        principalTable: "Szafy_sieciowe",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Etapy_pomieszczenia",
                columns: table => new
                {
                    etap_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    pomieszczenie_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Etapy_pomieszczenia", x => new { x.etap_id, x.pomieszczenie_id });
                    table.ForeignKey(
                        name: "FK_Etapy_pomieszczenia_Etapy_prac_etap_id",
                        column: x => x.etap_id,
                        principalTable: "Etapy_prac",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Etapy_pomieszczenia_Pomieszczenia_pomieszczenie_id",
                        column: x => x.pomieszczenie_id,
                        principalTable: "Pomieszczenia",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Gniazda",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    pomieszczenie_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    serwisant_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    oznaczenie_techniczne = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    liczba_gniazd = table.Column<int>(type: "int", nullable: false),
                    typ_gniazda = table.Column<int>(type: "int", maxLength: 20, nullable: false),
                    urządzenia_końcowe = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    zdjęcie_zbiżenie_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    zdjęcie_odległość_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    status = table.Column<int>(type: "int", maxLength: 20, nullable: false),
                    data_instalacji = table.Column<DateTime>(type: "datetime2", nullable: false),
                    NearPhotoId1 = table.Column<int>(type: "int", nullable: true),
                    FarPhotoId1 = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Gniazda", x => x.id);
                    table.ForeignKey(
                        name: "FK_Gniazda_FileAttachment_FarPhotoId1",
                        column: x => x.FarPhotoId1,
                        principalTable: "FileAttachment",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Gniazda_FileAttachment_NearPhotoId1",
                        column: x => x.NearPhotoId1,
                        principalTable: "FileAttachment",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Gniazda_Pomieszczenia_pomieszczenie_id",
                        column: x => x.pomieszczenie_id,
                        principalTable: "Pomieszczenia",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Gniazda_Użytkownicy_serwisant_id",
                        column: x => x.serwisant_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Etapy_gniazda",
                columns: table => new
                {
                    etap_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    gniazdo_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Etapy_gniazda", x => new { x.etap_id, x.gniazdo_id });
                    table.ForeignKey(
                        name: "FK_Etapy_gniazda_Etapy_prac_etap_id",
                        column: x => x.etap_id,
                        principalTable: "Etapy_prac",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Etapy_gniazda_Gniazda_gniazdo_id",
                        column: x => x.gniazdo_id,
                        principalTable: "Gniazda",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Pomiary",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    gniazdo_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    serwisant_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    plik_raportu_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    wynik_pomiaru = table.Column<int>(type: "int", maxLength: 30, nullable: false),
                    parametry_techniczne = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    data_pomiaru = table.Column<DateTime>(type: "datetime2", nullable: false),
                    status_certyfikacji = table.Column<int>(type: "int", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Pomiary", x => x.id);
                    table.ForeignKey(
                        name: "FK_Pomiary_Gniazda_gniazdo_id",
                        column: x => x.gniazdo_id,
                        principalTable: "Gniazda",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Pomiary_Użytkownicy_serwisant_id",
                        column: x => x.serwisant_id,
                        principalTable: "Użytkownicy",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Dokumenty_wykonawcze_projekt_id",
                table: "Dokumenty_wykonawcze",
                column: "projekt_id");

            migrationBuilder.CreateIndex(
                name: "IX_Etapy_gniazda_gniazdo_id",
                table: "Etapy_gniazda",
                column: "gniazdo_id");

            migrationBuilder.CreateIndex(
                name: "IX_Etapy_pomieszczenia_pomieszczenie_id",
                table: "Etapy_pomieszczenia",
                column: "pomieszczenie_id");

            migrationBuilder.CreateIndex(
                name: "IX_Etapy_prac_projekt_id",
                table: "Etapy_prac",
                column: "projekt_id");

            migrationBuilder.CreateIndex(
                name: "IX_Etapy_prac_przypisany_do",
                table: "Etapy_prac",
                column: "przypisany_do");

            migrationBuilder.CreateIndex(
                name: "IX_FileAttachment_UploadedById1",
                table: "FileAttachment",
                column: "UploadedById1");

            migrationBuilder.CreateIndex(
                name: "IX_Gniazda_FarPhotoId1",
                table: "Gniazda",
                column: "FarPhotoId1");

            migrationBuilder.CreateIndex(
                name: "IX_Gniazda_NearPhotoId1",
                table: "Gniazda",
                column: "NearPhotoId1");

            migrationBuilder.CreateIndex(
                name: "IX_Gniazda_oznaczenie_techniczne",
                table: "Gniazda",
                column: "oznaczenie_techniczne",
                unique: true,
                filter: "[oznaczenie_techniczne] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Gniazda_pomieszczenie_id",
                table: "Gniazda",
                column: "pomieszczenie_id");

            migrationBuilder.CreateIndex(
                name: "IX_Gniazda_serwisant_id",
                table: "Gniazda",
                column: "serwisant_id");

            migrationBuilder.CreateIndex(
                name: "IX_Panele_szaf_szafa_id",
                table: "Panele_szaf",
                column: "szafa_id");

            migrationBuilder.CreateIndex(
                name: "IX_Pomiary_gniazdo_id",
                table: "Pomiary",
                column: "gniazdo_id");

            migrationBuilder.CreateIndex(
                name: "IX_Pomiary_serwisant_id",
                table: "Pomiary",
                column: "serwisant_id");

            migrationBuilder.CreateIndex(
                name: "IX_Pomieszczenia_pietro_id",
                table: "Pomieszczenia",
                column: "pietro_id");

            migrationBuilder.CreateIndex(
                name: "IX_Poziomy_projekt_id",
                table: "Poziomy",
                column: "projekt_id");

            migrationBuilder.CreateIndex(
                name: "IX_Projekty_inwestor_id",
                table: "Projekty",
                column: "inwestor_id");

            migrationBuilder.CreateIndex(
                name: "IX_Projekty_kierownik_id",
                table: "Projekty",
                column: "kierownik_id");

            migrationBuilder.CreateIndex(
                name: "IX_Projekty_lokalizacja_id",
                table: "Projekty",
                column: "lokalizacja_id");

            migrationBuilder.CreateIndex(
                name: "RoleNameIndex",
                table: "Role",
                column: "NormalizedName",
                unique: true,
                filter: "[NormalizedName] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Role_Claims_RoleId",
                table: "Role_Claims",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "IX_Serwisanci_w_projektach_serwisant_id",
                table: "Serwisanci_w_projektach",
                column: "serwisant_id");

            migrationBuilder.CreateIndex(
                name: "IX_Sesje_user_id",
                table: "Sesje",
                column: "user_id");

            migrationBuilder.CreateIndex(
                name: "IX_Szafy_sieciowe_projekt_id",
                table: "Szafy_sieciowe",
                column: "projekt_id");

            migrationBuilder.CreateIndex(
                name: "IX_Uwagi_autor_id",
                table: "Uwagi",
                column: "autor_id");

            migrationBuilder.CreateIndex(
                name: "EmailIndex",
                table: "Użytkownicy",
                column: "NormalizedEmail");

            migrationBuilder.CreateIndex(
                name: "UserNameIndex",
                table: "Użytkownicy",
                column: "NormalizedUserName",
                unique: true,
                filter: "[NormalizedUserName] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Użytkownicy_Claims_UserId",
                table: "Użytkownicy_Claims",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Użytkownicy_Loginy_UserId",
                table: "Użytkownicy_Loginy",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Użytkownicy_Role_RoleId",
                table: "Użytkownicy_Role",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "IX_Załączniki_dodane_przez",
                table: "Załączniki",
                column: "dodane_przez");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Dokumenty_wykonawcze");

            migrationBuilder.DropTable(
                name: "Etapy_gniazda");

            migrationBuilder.DropTable(
                name: "Etapy_pomieszczenia");

            migrationBuilder.DropTable(
                name: "Panele_szaf");

            migrationBuilder.DropTable(
                name: "Pomiary");

            migrationBuilder.DropTable(
                name: "Role_Claims");

            migrationBuilder.DropTable(
                name: "Serwisanci_w_projektach");

            migrationBuilder.DropTable(
                name: "Sesje");

            migrationBuilder.DropTable(
                name: "Uwagi");

            migrationBuilder.DropTable(
                name: "Użytkownicy_Claims");

            migrationBuilder.DropTable(
                name: "Użytkownicy_Loginy");

            migrationBuilder.DropTable(
                name: "Użytkownicy_Role");

            migrationBuilder.DropTable(
                name: "Użytkownicy_Tokeny");

            migrationBuilder.DropTable(
                name: "Załączniki");

            migrationBuilder.DropTable(
                name: "Etapy_prac");

            migrationBuilder.DropTable(
                name: "Szafy_sieciowe");

            migrationBuilder.DropTable(
                name: "Gniazda");

            migrationBuilder.DropTable(
                name: "Role");

            migrationBuilder.DropTable(
                name: "FileAttachment");

            migrationBuilder.DropTable(
                name: "Pomieszczenia");

            migrationBuilder.DropTable(
                name: "Poziomy");

            migrationBuilder.DropTable(
                name: "Projekty");

            migrationBuilder.DropTable(
                name: "Lokalizacje");

            migrationBuilder.DropTable(
                name: "Użytkownicy");
        }
    }
}
