'use client';

import {
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { Button, Card, Modal, Pagination, Space, Table, Tag, message } from 'antd';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import userService, {
  IAppUserDto,
  IAppUserSearchRequest,
} from '@/services/appUser/appUser.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import UpsertModal from './modals/UpsertModal';

const { confirm } = Modal;

const QLNguoiDung: React.FC = () => {
  /* ====================== Redux ====================== */
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);

  /* ====================== State ====================== */
  const [items, setItems] = useState<IAppUserDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IAppUserDto | null>(null);
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const [search, setSearch] = useState<IAppUserSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
  });

  /* ====================== Fetch Data ====================== */
  const fetchData = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await userService.getData({
        ...search,
        searchText: search.searchText || undefined,
      });

      if (!res?.data) {
        message.error('Lỗi lấy danh sách người dùng');
        return;
      }

      setItems(res.data.items);
      setTotalCount(res.data.totalCount || 0);
    } catch {
      message.error('Lỗi lấy danh sách người dùng');
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch, search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /* ====================== Handlers ====================== */
  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: IAppUserDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      const res = editingItem
        ? await userService.update(editingItem.id!, values)
        : await userService.create(values);

      if (!res.status) {
        message.error(res.message);
        return false;
      }

      message.success(editingItem ? 'Cập nhật thành công' : 'Tạo thành công');
      setIsModalOpen(false);
      fetchData();
      return true;
    } catch {
      message.error('Lỗi lưu dữ liệu');
      return false;
    }
  };

  const handleDelete = (id: string) => {
    confirm({
      title: 'Xác nhận xóa',
      icon: <ExclamationCircleFilled />,
      content: 'Hành động này không thể hoàn tác',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await userService.delete(id);
          res.status ? message.success('Xóa thành công') : message.error('Xóa thất bại');
          fetchData();
        } catch {
          message.error('Lỗi xóa');
        }
      },
    });
  };

  /* ====================== Table Columns ====================== */
  const columns = useMemo(
    () => [
      {
        title: 'STT',
        width: 60,
        render: (_: any, __: any, index: number) =>
          (search.pageIndex - 1) * search.pageSize + index + 1,
      },
      { title: 'Tài khoản', dataIndex: 'userName' },
      { title: 'Họ tên', dataIndex: 'name' },
      { title: 'Email', dataIndex: 'email' },
      {
        title: 'Vai trò',
        render: (_: any, record: IAppUserDto) =>
          record.listRole?.map((role, i) => (
            <Tag color="cyan" key={i}>
              {role}
            </Tag>
          )),
      },
      {
        title: 'Trạng thái',
        width: 120,
        render: (v: boolean) =>
          v ? <Tag color="error">Khóa</Tag> : <Tag color="success">Hoạt động</Tag>,
      },
      {
        title: 'Thao tác',
        width: 160,
        render: (_: any, record: IAppUserDto) => (
          <Space>
            <Button
              size="small"
              type="primary"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              Sửa
            </Button>
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record.id!)}
            >
              Xóa
            </Button>
          </Space>
        ),
      },
    ],
    [search.pageIndex, search.pageSize]
  );

  /* ====================== Render ====================== */
  return (
    <div>
      <AutoBreadcrumb />

      <Card style={{ marginTop: 16 }}>
        <Space style={{ marginBottom: 16, justifyContent: 'flex-end', width: '100%' }}>
          <Button
            type="primary"
            icon={isSearchVisible ? <CloseOutlined /> : <SearchOutlined />}
            onClick={() => setIsSearchVisible((v) => !v)}
          >
            {isSearchVisible ? 'Ẩn tìm kiếm' : 'Tìm kiếm'}
          </Button>

          <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleCreate}>
            Thêm mới
          </Button>
        </Space>

        <Table
          bordered
          rowKey="id"
          loading={loading}
          columns={columns as any}
          dataSource={items}
          pagination={false}
          scroll={{ x: 'max-content' }}
        />

        <div className="flex justify-end">
          <Pagination
            style={{ marginTop: 16 }}
            current={search.pageIndex}
            pageSize={search.pageSize}
            total={totalCount}
            onChange={(page) => setSearch((prev) => ({ ...prev, pageIndex: page }))}
            onShowSizeChange={(_, size) =>
              setSearch((prev) => ({
                ...prev,
                pageIndex: 1,
                pageSize: size,
              }))
            }
          />
        </div>
      </Card>

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default withAuthorization(QLNguoiDung, 'QLNguoiDung');
