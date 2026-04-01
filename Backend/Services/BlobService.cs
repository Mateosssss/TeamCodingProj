using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Azure.Storage.Sas;
using Backend.Services.Interfaces;

namespace Backend.Services
{
    public class BlobService : IBlobService
    {
        private readonly BlobContainerClient _container;

        public BlobService(IConfiguration config)
        {
            var client = new BlobServiceClient(config["AzureBlob:ConnectionString"]);
            _container = client.GetBlobContainerClient("files");
        }

        public async Task<string> UploadAsync(Stream fileStream, string path, string contentType)
        {
            var blob = _container.GetBlobClient(path);

            await blob.UploadAsync(fileStream, new BlobHttpHeaders
            {
                ContentType = contentType
            });

            return path;
        }

        public async Task<Stream> DownloadAsync(string path)
        {
            var blob = _container.GetBlobClient(path);

            var response = await blob.DownloadAsync();
            return response.Value.Content;
        }

        public async Task DeleteAsync(string path)
        {
            var blob = _container.GetBlobClient(path);
            await blob.DeleteIfExistsAsync();
        }

        public string GetPhotoUrl(string path, int expiryMinutes = 10)
        {
            var blob = _container.GetBlobClient(path);

            var sasBuilder = new BlobSasBuilder
            {
                BlobContainerName = _container.Name,
                BlobName = path,
                Resource = "b",
                ExpiresOn = DateTimeOffset.UtcNow.AddMinutes(expiryMinutes)
            };

            sasBuilder.SetPermissions(BlobSasPermissions.Read);

            var sasUri = blob.GenerateSasUri(sasBuilder);

            return sasUri.ToString();
        }
    }
}