using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using CampaignReportMVC.Models;
// using CampaignReportMVC.Data; // uncomment if using DbContext

namespace CampaignReportMVC.Controllers
{
    public class ReportsController : Controller
    {
        // If using DbContext, inject it:
        // private readonly AppDbContext _db;
        // public ReportsController(AppDbContext db) => _db = db;

        public IActionResult AdvancedReport()
        {
            // MOCK data - default
            var model = new CampaignReportViewModel
            {
                CampaignName = "حملة مضغوط بيئنا",
                ReportDate = DateTime.Now,
                TotalViews = 12800,
                TotalLikes = 4200,
                TotalShares = 900,
                TotalComments = 300,
                TopVideos = new List<VideoItem>
                {
                    new VideoItem { Id = 1, Title = "فيديو 1", Description = "محتوى رائع", Views = 3400, Likes = 700, Status = "Trending" },
                    new VideoItem { Id = 2, Title = "فيديو 2", Description = "تأثيري بيئي", Views = 2900, Likes = 600, Status = "New" },
                    new VideoItem { Id = 3, Title = "فيديو 3", Description = "مقطع قصير", Views = 2100, Likes = 400, Status = "Stable" }
                }
            };

            return View(model);
        }

        // Example action to use DB videos (if EF Core enabled)
        /*
        public IActionResult AdvancedReport()
        {
            var videos = _db.Videos.ToList();
            var model = new CampaignReportViewModel
            {
                CampaignName = "حملة مضغوط بيئنا (DB)",
                ReportDate = DateTime.Now,
                TotalViews = videos.Sum(v => v.Views),
                TotalLikes = videos.Sum(v => v.Likes),
                TotalShares = 0,
                TotalComments = 0,
                TopVideos = videos
            };
            return View(model);
        }
        */
    }
}
