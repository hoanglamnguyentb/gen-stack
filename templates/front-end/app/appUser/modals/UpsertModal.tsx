'use client';

import { DatePicker, Form, Input, Modal, Radio } from 'antd';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import React, { useEffect, useMemo } from 'react';

import { IAppUserDto } from '@/services/appUser/appUser.service';

dayjs.extend(utc);

interface UpsertModalProps {
  open: boolean;
  data: IAppUserDto | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<boolean>;
}

const UpsertModal: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  /* ====================== Effect ====================== */
  useEffect(() => {
    if (!open) return;

    if (!data) {
      form.resetFields();
      return;
    }

    form.setFieldsValue({
      ...data,
      ngaySinh: data.ngaySinh ? dayjs.utc(data.ngaySinh) : null,
    });
  }, [open, data, form]);

  /* ====================== Handlers ====================== */
  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      const success = await onSubmit({
        ...values,
        id: data?.id,
        ngaySinh: values.ngaySinh ? values.ngaySinh.toISOString() : null,
      });

      if (success) {
        form.resetFields();
      }
    } catch {
      // validate lỗi thì antd tự handle
    }
  };

  /* ====================== Memo ====================== */
  const modalTitle = useMemo(() => (data ? 'Chỉnh sửa người dùng' : 'Thêm mới người dùng'), [data]);

  /* ====================== Render ====================== */
  return (
    <Modal
      title={modalTitle}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
      width={600}
      destroyOnClose
      style={{ top: 20 }}
    >
      <Form form={form} layout="vertical">
        {/* ===== Tạo mới: tài khoản & mật khẩu ===== */}
        {!data && (
          <>
            <Form.Item
              name="userName"
              label="Tài khoản"
              rules={[
                { required: true, message: 'Vui lòng nhập tài khoản' },
                {
                  pattern: /^[a-zA-Z0-9]+$/,
                  message: 'Không chứa dấu hoặc khoảng trắng',
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="matKhau"
              label="Mật khẩu"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu' },
                { min: 8, message: 'Mật khẩu tối thiểu 8 ký tự' },
              ]}
            >
              <Input.Password />
            </Form.Item>
          </>
        )}

        {/* ===== Thông tin chung ===== */}
        <Form.Item
          name="name"
          label="Họ tên"
          rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Vui lòng nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="phoneNumber"
          label="Điện thoại"
          rules={[
            {
              pattern: /^[0-9]{10}$/,
              message: 'Số điện thoại phải có 10 chữ số',
            },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="ngaySinh" label="Ngày sinh">
          <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
        </Form.Item>

        <Form.Item name="gender" label="Giới tính">
          <Radio.Group>
            <Radio value={1}>Nam</Radio>
            <Radio value={0}>Nữ</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item name="diaChi" label="Địa chỉ">
          <Input.TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
