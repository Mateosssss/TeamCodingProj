using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Backend.Services.Interfaces
{
    public interface IBlobService
    {
        Task<string> UploadAsync(Stream fileStream, string path, string contentType);
        Task<Stream> DownloadAsync(string path);
        Task DeleteAsync(string path);
        string GetPhotoUrl(string path, int expiryMinutes = 10);
    }
}