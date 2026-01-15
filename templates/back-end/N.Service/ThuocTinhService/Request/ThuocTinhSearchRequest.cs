namespace N.Service.ThuocTinhService.Request
{
    public class ThuocTinhSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SearchText { get; set; }
    }
}