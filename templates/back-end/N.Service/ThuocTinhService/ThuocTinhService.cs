using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.ThuocTinhService.Dto;
using N.Service.ThuocTinhService.Request;

namespace N.Service.ThuocTinhService
{
    public interface IThuocTinhService : IService<ThuocTinh>
    {
        Task<PagedList<ThuocTinhDto>> GetList(ThuocTinhSearchRequest search);

        Task<ThuocTinhDto?> GetDetail(Guid id);
    }

    public class ThuocTinhService : Service<ThuocTinh>, IThuocTinhService
    {
        private readonly IMapper _mapper;

        public ThuocTinhService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<ThuocTinhDto>> GetList(ThuocTinhSearchRequest search)
        {
            try
            {
                var query = GetQueryable().Where(x => !x.IsDeleted);

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<ThuocTinh, ThuocTinhDto>(x))
                    .ToListAsync();

                return new PagedList<ThuocTinhDto>(
                    items,
                    search.PageIndex,
                    search.PageSize,
                    totalCount
                );
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<ThuocTinhDto?> GetDetail(Guid id)
        {
            var ThuocTinh = await GetByIdAsync(id);
            return ThuocTinh != null ? _mapper.Map<ThuocTinh, ThuocTinhDto>(ThuocTinh) : null;
        }
    }
}