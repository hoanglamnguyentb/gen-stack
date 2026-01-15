using N.Model.Entities;
using System.ComponentModel.DataAnnotations;

namespace N.Service.ThuocTinhService.Request
{
    public class UpsertThuocTinhRequest
    {
        public int GameId { get; set; }
        public string TenThuocTinh { get; set; } = null!;
        public string KieuDuLieu { get; set; } = null!;
        public bool BatBuoc { get; set; } = false;
        public int ThuTuHienThi { get; set; } = 0;
        public Game Game { get; set; } = null!;
        public string? NhomDanhmucCode { get; set; }
        public long? NhomDanhMucId { get; set; }
    }
}