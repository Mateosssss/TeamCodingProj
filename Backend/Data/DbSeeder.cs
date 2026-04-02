using Microsoft.EntityFrameworkCore;
using ProjektZespołówka.Models;
using Microsoft.AspNetCore.Identity;

namespace ProjektZespołówka.Data
{
    public static class DbSeeder
    {
        public static async Task InitializeAsync(AppDbContext context, UserManager<User> userManager)
        {
            context.Database.EnsureCreated();

            if (context.Users.Any())
            {
                return;
            }

            var adminId = Guid.NewGuid();
            var managerId = Guid.NewGuid();
            var technician1Id = Guid.NewGuid();
            var technician2Id = Guid.NewGuid();
            var investorId = Guid.NewGuid();

            // users - created with UserManager to properly hash passwords
            var users = new (User user, string password)[]
            {
                (new User {
                    Id = adminId,
                    Email = "admin@cloudwire.pl",
                    UserName = "admin@cloudwire.pl",
                    Name_Surname = "Jan Kowalski",
                    role = Helpers.UserRole.Admin,
                    createdAt = DateTime.UtcNow
                }, "Admin123!"),
                (new User {
                    Id = managerId,
                    Email = "manager@cloudwire.pl",
                    UserName = "manager@cloudwire.pl",
                    Name_Surname = "Anna Nowak",
                    role = Helpers.UserRole.Manager,
                    createdAt = DateTime.UtcNow
                }, "Manager123!"),
                (new User {
                    Id = technician1Id,
                    Email = "tech1@cloudwire.pl",
                    UserName = "tech1@cloudwire.pl",
                    Name_Surname = "Piotr Wiśniewski",
                    role = Helpers.UserRole.ServiceWorker,
                    createdAt = DateTime.UtcNow
                }, "Tech123!"),
                (new User {
                    Id = technician2Id,
                    Email = "tech2@cloudwire.pl",
                    UserName = "tech2@cloudwire.pl",
                    Name_Surname = "Marta Zielińska",
                    role = Helpers.UserRole.ServiceWorker,
                    createdAt = DateTime.UtcNow
                }, "Tech123!"),
                (new User {
                    Id = investorId,
                    Email = "investor@firma.pl",
                    UserName = "investor@firma.pl",
                    Name_Surname = "Robert Firma",
                    role = Helpers.UserRole.Investor,
                    createdAt = DateTime.UtcNow
                }, "Investor123!")
            };

            foreach (var (user, password) in users)
            {
                await userManager.CreateAsync(user, password);
            }

            // localizations
            var locationId = Guid.NewGuid();
            var localization = new Localization
            {
                Id = locationId,
                Name = "Biurowiec Galaxy",
                Description = "Nowoczesny biurowiec klasy A w centrum miasta",
                Address = "ul. Biznesowa 123",
                City = "00-001 Warszawa",
                ContactEmail = "biuro@galaxy.pl",
                ContactPhone = "+48 22 123 4567",
                createdAt = DateTime.UtcNow
            };

            context.Localizations.Add(localization);
            context.SaveChanges();

            // project
            var projectId = Guid.NewGuid();
            var project = new Project
            {
                Id = projectId,
                Title = "Instalacja sieci strukturalnej - Biurowiec Galaxy",
                Description = "Kompleksowa instalacja sieci LAN w biurowcu",
                Address = "ul. Biznesowa 123",
                City = "00-001 Warszawa",
                ContactPhone = "+48 22 987 6543",
                ContactEmail = "projekt@galaxy.pl",
                Client = "NEUCA S.A.",
                Status = Helpers.ProjectStatus.InProgress,
                ManagerId = managerId,
                InvestorId = investorId,
                CreatedAt = DateTime.UtcNow,
                LocationId = locationId
            };

            context.Projects.Add(project);
            context.SaveChanges();

            // service workers
            var serviceWorkers = new ServiceWorkerInProject[]
            {
                new ServiceWorkerInProject
                {
                    ProjectId = projectId,
                    ServiceWorkerId = technician1Id,
                    AssignedAt = DateTime.UtcNow
                },
                new ServiceWorkerInProject
                {
                    ProjectId = projectId,
                    ServiceWorkerId = technician2Id,
                    AssignedAt = DateTime.UtcNow.AddDays(-1)
                }
            };

            context.ServiceWorkerInProjects.AddRange(serviceWorkers);
            context.SaveChanges();

            // levels
            var levelId = Guid.NewGuid();
            var level = new Levels
            {
                Id = levelId,
                ProjectId = projectId,
                LevelNumber = 1,
                TechnicalDescription = "Parter - strefa recepcyjna i biurowa",
                CableType = "CAT6A UTP",
                NVP = "0.69",                           
                LevelPlanFileAttachmentId = Guid.NewGuid().ToString(),
                CreatedAt = DateTime.UtcNow
            };

            context.Levels.Add(level);
            context.SaveChanges();

            // rooms
            var room1Id = Guid.NewGuid();
            var room2Id = Guid.NewGuid();
            var room3Id = Guid.NewGuid();

            var rooms = new Room[]
            {
                new Room
                {
                    Id = room1Id,
                    LevelId = levelId,
                    Number = "101",                             
                    TechnicalName = "Biuro open-space",
                    TechnicalCode = "BIURO-OS-101",
                    CoordinatesOnPlan = "{\"x\": 120, \"y\": 150, \"width\": 400, \"height\": 300}",
                    Documentation = "https://example.com/instalacja_biuro.pdf",
                    InstallationWorkDescription = "Montaż okablowania strukturalnego",
                    RoomPhotoId = "https://example.com/roomphoto1.jpg"
                },
                new Room
                {
                    Id = room2Id,
                    LevelId = levelId,
                    Number = "102",                             
                    TechnicalName = "Sala konferencyjna",
                    TechnicalCode = "SALA-KONF-102",
                    CoordinatesOnPlan = "{\"x\": 600, \"y\": 150, \"width\": 500, \"height\": 400}",
                    Documentation = "https://example.com/instalacja_sala.pdf",
                    InstallationWorkDescription = "Instalacja gniazd sieciowych i multimedialnych",
                    RoomPhotoId = "https://example.com/roomphoto2.jpg"
                },
                new Room
                {
                    Id = room3Id,
                    LevelId = levelId,
                    Number = "103",                            
                    TechnicalName = "Serwerownia",
                    TechnicalCode = "SERWER-103",
                    CoordinatesOnPlan = "{\"x\": 50, \"y\": 500, \"width\": 300, \"height\": 250}",
                    Documentation = "https://example.com/instalacja_serwerownia.pdf",
                    InstallationWorkDescription = "Okablowanie światłowodowe",
                    RoomPhotoId = "https://example.com/roomphoto3.jpg"
                }
            };

            context.Rooms.AddRange(rooms);
            context.SaveChanges();

            // outlets
            var outlet1Id = Guid.NewGuid();
            var outlet2Id = Guid.NewGuid();
            var outlet3Id = Guid.NewGuid();

            var outlets = new Outlet[]
            {
                new Outlet
                {
                    Id = outlet1Id,
                    RoomId = room1Id,
                    ServedById = technician1Id,
                    TechnicalName = "GN-101-01",
                    OutletCount = 1,
                    Type = Helpers.OutletType.Data,                       
                    EndDeviceDescription = "AP01 - Access Point",        
                    NearPhotoId = "https://example.com/photo1_near.jpg",
                    FarPhotoId = "https://example.com/photo1_far.jpg",
                    Documentation = "https://example.com/GN-101-01.pdf",
                    Status = Helpers.OutletStatus.Active,               
                    InstallationDate = DateTime.UtcNow.AddDays(-5)
                },
                new Outlet
                {
                    Id = outlet2Id,
                    RoomId = room1Id,
                    ServedById = technician2Id,
                    TechnicalName = "GN-101-02",
                    OutletCount = 1,
                    Type = Helpers.OutletType.Telephone,               
                    EndDeviceDescription = "Telefon IP",                 
                    NearPhotoId = "https://example.com/photo2_near.jpg",
                    FarPhotoId = "https://example.com/photo2_far.jpg",
                    Documentation = "https://example.com/GN-101-02.pdf",
                    Status = Helpers.OutletStatus.UnderMaintenance,            
                    InstallationDate = DateTime.UtcNow.AddDays(-3)
                },
                new Outlet
                {
                    Id = outlet3Id,
                    RoomId = room2Id,
                    ServedById = technician1Id,
                    TechnicalName = "GN-102-01",
                    OutletCount = 1,
                    Type = Helpers.OutletType.Data,
                    EndDeviceDescription = "Projektor",
                    NearPhotoId = "https://example.com/photo3_near.jpg",
                    FarPhotoId = "https://example.com/photo3_far.jpg",
                    Documentation = "https://example.com/GN-102-01.pdf",
                    Status = Helpers.OutletStatus.Active,
                    InstallationDate = DateTime.UtcNow.AddDays(-2)
                }
            };

            context.Outlets.AddRange(outlets);
            context.SaveChanges();

            // measurements
            var measurements = new Measurments[]
            {
                new Measurments
                {
                    Id = Guid.NewGuid(),
                    OutletId = outlet1Id,
                    ServiceWorkerId = technician1Id,
                    AttachmentId = "https://example.com/report1.pdf",  
                    Type = Helpers.MeasurementType.Correct,
                    TechnicalDetails = "{\"dlugosc\": \"45.5m\", \"tłumienność\": \"21.3dB\", \"test\": \"PASS\"}",
                    MeasuredAt = DateTime.UtcNow.AddDays(-1),
                    Certification = Helpers.CertificationStatus.Approved
                },
                new Measurments
                {
                    Id = Guid.NewGuid(),
                    OutletId = outlet2Id,
                    ServiceWorkerId = technician2Id,
                    AttachmentId = "https://example.com/report2.pdf",
                    Type = Helpers.MeasurementType.With_Error_Margin,
                    TechnicalDetails = "{\"dlugosc\": \"48.2m\", \"tłumienność\": \"24.1dB\", \"test\": \"MARGINAL\"}",
                    MeasuredAt = DateTime.UtcNow.AddHours(-6),
                    Certification = Helpers.CertificationStatus.Pending
                }
            };

            context.Measurments.AddRange(measurements);
            context.SaveChanges();

            // network racks
            var networkRackId = Guid.NewGuid();
            var networkRack = new NetworkRack
            {
                Id = networkRackId,
                ProjectId = projectId,
                Model = "APC NetShelter SX 42U",
                Size = "42U",
                Location = "Serwerownia, pokój 103",
                FrontViewImageId = "https://example.com/rack_front.jpg",  
                RearViewImageId = "https://example.com/rack_rear.jpg",
                SideViewImageId = "https://example.com/rack_side.jpg",
                InstallationDate = DateTime.UtcNow.AddDays(-10)
            };

            context.NetworkRacks.Add(networkRack);
            context.SaveChanges();

            // rack panels
            var rackPanels = new RackPanel[]
            {
                new RackPanel
                {
                    Id = Guid.NewGuid(),
                    NetworkRackId = networkRackId,
                    Type = "Patch panel 48 portów CAT6",
                    PortNumber = 48,
                    Position = "U10-U12"
                },
                new RackPanel
                {
                    Id = Guid.NewGuid(),
                    NetworkRackId = networkRackId,
                    Type = "Switch Cisco 2960X 48 portów",
                    PortNumber = 48,
                    Position = "U13-U14"
                },
                new RackPanel
                {
                    Id = Guid.NewGuid(),
                    NetworkRackId = networkRackId,
                    Type = "Panel keystone 12 portów",
                    PortNumber = 12,
                    Position = "U15"
                }
            };

            context.RackPanels.AddRange(rackPanels);
            context.SaveChanges();

            // work stages
            var workStage1Id = Guid.NewGuid();
            var workStage2Id = Guid.NewGuid();
            var workStage3Id = Guid.NewGuid();

            var workStages = new WorkStages[]
            {
                new WorkStages
                {
                    Id = workStage1Id,
                    ProjectId = projectId,
                    StageName = "Projektowanie i planowanie",
                    Description = "Przygotowanie dokumentacji projektowej",
                    AssignedUserId = managerId,
                    Deadline = DateTime.UtcNow.AddDays(-30),
                    Status = Helpers.WorkStatus.Completed,
                    StartedAt = DateTime.UtcNow.AddDays(-45),
                    CompletedAt = DateTime.UtcNow.AddDays(-30)
                },
                new WorkStages
                {
                    Id = workStage2Id,
                    ProjectId = projectId,
                    StageName = "Instalacja okablowania",
                    Description = "Montaż przewodów i gniazd sieciowych",
                    AssignedUserId = technician1Id,
                    Deadline = DateTime.UtcNow.AddDays(15),
                    Status = Helpers.WorkStatus.InProgress,
                    StartedAt = DateTime.UtcNow.AddDays(-20),
                    CompletedAt = null
                },
                new WorkStages
                {
                    Id = workStage3Id,
                    ProjectId = projectId,
                    StageName = "Testy i certyfikacja",
                    Description = "Pomiary i certyfikacja okablowania",
                    AssignedUserId = technician2Id,
                    Deadline = DateTime.UtcNow.AddDays(30),
                    Status = Helpers.WorkStatus.NotStarted,
                    StartedAt = null,                                    
                    CompletedAt = null
                }
            };

            context.WorkStages.AddRange(workStages);
            context.SaveChanges();

            // room stages
            var roomStages = new RoomStages[]
            {
                new RoomStages { WorkStageId = workStage2Id, RoomId = room1Id },
                new RoomStages { WorkStageId = workStage2Id, RoomId = room2Id },
                new RoomStages { WorkStageId = workStage3Id, RoomId = room1Id }
            };

            context.RoomsStages.AddRange(roomStages);
            context.SaveChanges();

            // outlet stages
            var outletStages = new OutletStages[]
            {
                new OutletStages { WorkStageId = workStage2Id, OutletId = outlet1Id },
                new OutletStages { WorkStageId = workStage2Id, OutletId = outlet2Id },
                new OutletStages { WorkStageId = workStage3Id, OutletId = outlet1Id }
            };

            context.OutletsStages.AddRange(outletStages);
            context.SaveChanges();

            // comments
            var comments = new Comments[]
            {
                new Comments
                {
                    Id = Guid.NewGuid(),
                    EntityType = Helpers.EntityType.Project,
                    EntityId = projectId,
                    AuthorId = managerId,
                    Content = "Projekt przebiega zgodnie z planem, brak opóźnień.",
                    Status = Helpers.CommentStatus.Closed,
                    CreatedAt = DateTime.UtcNow.AddDays(-5)
                },
                new Comments
                {
                    Id = Guid.NewGuid(),
                    EntityType = Helpers.EntityType.Outlet,
                    EntityId = outlet2Id,
                    AuthorId = technician1Id,
                    Content = "Gniazdo wymaga dodatkowego zabezpieczenia przed kurzem",
                    Status = Helpers.CommentStatus.Open,
                    CreatedAt = DateTime.UtcNow.AddDays(-2)
                }
            };

            context.Comments.AddRange(comments);
            context.SaveChanges();

            // addons
            var addons = new Addons[]
            {
                new Addons
                {
                    Id = Guid.NewGuid(),
                    EntityType = "Project",
                    EntityId = 1,
                    FileAttachmentId = Guid.NewGuid(),
                    UploadedByUserId = managerId,
                    UploadedAt = DateTime.UtcNow.AddDays(-25)
                }
            };

            context.Addons.AddRange(addons);
            context.SaveChanges();

            // executive documents
            var executiveDocs = new ExecutiveDocuments[]
            {
                new ExecutiveDocuments
                {
                    Id = Guid.NewGuid(),
                    ProjectId = projectId,
                    DocumentId = Guid.NewGuid(),
                    UploadedAt = DateTime.UtcNow.AddDays(-20),
                    RecipientId = "inwestor"                           
                }
            };

            context.ExecutiveDocuments.AddRange(executiveDocs);
            context.SaveChanges();

            Console.WriteLine("database seeded");
        }
    }
}