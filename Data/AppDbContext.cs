using Microsoft.EntityFrameworkCore;
using CampaignReportMVC.Models;

namespace CampaignReportMVC.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<VideoItem> Videos { get; set; }
    }
}
