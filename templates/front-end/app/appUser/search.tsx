'use client';

import { SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';

import Flex from '@/components/shared-components/Flex';
import roleService from '@/services/role/role.service';
import { IAppUserSearchRequest } from '@/services/appUser/appUser.service';
import { DropdownOption } from '@/types/general';
import { fetchDropdown } from '@/utils/fetchDropdown';

import classes from './page.module.css';

interface SearchProps {
  onFinish?: (values: IAppUserSearchRequest) => void;
  dropVaiTros: DropdownOption[];
  setDropVaiTros: React.Dispatch<React.SetStateAction<DropdownOption[]>>;
}

const Search: React.FC<SearchProps> = ({ onFinish, dropVaiTros, setDropVaiTros }) => {
  /* ====================== Effects ====================== */
  useEffect(() => {
    const fetchDropdowns = async () => {
      await fetchDropdown(dropVaiTros, () => roleService.getDropdownId(), setDropVaiTros);
    };

    if (!dropVaiTros?.length) {
      fetchDropdowns();
    }
  }, [dropVaiTros, setDropVaiTros]);

  /* ====================== Render ====================== */
  return (
    <Card className={`${classes.customCardShadow} ${classes.mgButton10}`}>
      <Form<IAppUserSearchRequest> layout="vertical" autoComplete="off" onFinish={onFinish}>
        <Row gutter={24}>
          <Col span={6}>
            <Form.Item name="name" label="Họ tên">
              <Input placeholder="Họ tên" />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="userName" label="Tài khoản">
              <Input placeholder="Tài khoản" />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="email" label="Email">
              <Input placeholder="Email" />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="diaChi" label="Địa chỉ">
              <Input placeholder="Địa chỉ" />
            </Form.Item>
          </Col>
        </Row>

        <Flex alignItems="center" justifyContent="center">
          <Button
            type="primary"
            htmlType="submit"
            icon={<SearchOutlined />}
            className={classes.mgright5}
          >
            Tìm kiếm
          </Button>
        </Flex>
      </Form>
    </Card>
  );
};

export default Search;
