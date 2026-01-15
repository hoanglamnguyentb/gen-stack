import { ApiResponse, PagedList, DropdownOption } from '@/types/general';
import { apiService } from '../index';

export interface IAppUserDto {
  id?: string;
  userName?: string | null;
  name?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  diaChi?: string | null;
  ngaySinh?: any | null;
  lockoutEnabled?: boolean;
  gender?: number;
  picture?: string | null;
  gioiTinh_txt?: string | null;
  vaiTro?: string[];
  groupRole_response?: string[];
  groupRole_txt?: string;
  listRole?: string[];
  soDu?: number;
}

export interface IUpsertAppUserRequest {
  id?: string;
  userName: string | null;
  matKhau?: string;
  name: string | null;
  email: string | null;
  vaiTro: string[];
  phoneNumber?: string | null;
  ngaySinh?: string;
  gender?: string;
  diaChi?: string | null;
}

export interface IAppUserSearchRequest {
  name?: string;
  email?: string;
  userName?: string;
  diaChi?: string;
  vaiTro?: string[];
  pageIndex: number;
  pageSize: number;
  searchText?: string;
}

class UserService {
  private static _instance: UserService;
  public static get instance(): UserService {
    if (!UserService._instance) {
      UserService._instance = new UserService();
    }
    return UserService._instance;
  }

  public async create(model: IUpsertAppUserRequest): Promise<ApiResponse<IAppUserDto>> {
    try {
      const response = await apiService.post<IAppUserDto>(`/AspNetUsers/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(id: string, model: IUpsertAppUserRequest): Promise<ApiResponse<IAppUserDto>> {
    try {
      const response = await apiService.put<IAppUserDto>(`/AspNetUsers/Update/${id}`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IAppUserDto>> {
    try {
      const response = await apiService.get<IAppUserDto>(`/AspNetUsers/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IAppUserSearchRequest
  ): Promise<ApiResponse<PagedList<IAppUserDto>>> {
    try {
      const response = await apiService.post<PagedList<IAppUserDto>>(
        `/AspNetUsers/GetData`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getListUserByRole(
    search: IAppUserSearchRequest
  ): Promise<ApiResponse<PagedList<IAppUserDto>>> {
    try {
      const response = await apiService.post<PagedList<IAppUserDto>>(
        `/AspNetUsers/GetListUserByRole`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/AspNetUsers/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async lockUser(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/AspNetUsers/Lock/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async exportExcel(search: IAppUserSearchRequest): Promise<ApiResponse> {
    try {
      const response = await apiService.post(`/AspNetUsers/export`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropdown(): Promise<ApiResponse<DropdownOption[]>> {
    try {
      const response = await apiService.get<DropdownOption[]>(`/AspNetUsers/GetDropDown`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const userService = UserService.instance;
export default userService;
