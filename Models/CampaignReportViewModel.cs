using System;
using System.Collections.Generic;

namespace CampaignReportMVC.Models
{
    public class CampaignReportViewModel
    {
        public string CampaignName { get; set; }
        public DateTime ReportDate { get; set; }
        public int TotalViews { get; set; }
        public int TotalLikes { get; set; }
        public int TotalShares { get; set; }
        public int TotalComments { get; set; }
        public List<VideoItem> TopVideos { get; set; }
    }

    public class VideoItem
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public int Views { get; set; }
        public int Likes { get; set; }
        public string Status { get; set; }
    }
}
