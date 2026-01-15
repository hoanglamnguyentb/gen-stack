using System.ComponentModel.DataAnnotations;

namespace N.Model.Entities
{
    public class ThuocTinh : AuditableEntity
    {
        public int GameId { get; set; }
        public string? TenThuocTinh { get; set; }
        public string? KieuDuLieu { get; set; }
        public bool BatBuoc { get; set; }
        public int ThuTuHienThi { get; set; }
        public string? NhomDanhmucCode { get; set; }
        public long? NhomDanhMucId { get; set; }
    }
}