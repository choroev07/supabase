import React, { use, useEffect, useState } from "react";
import { getAllUsers } from "../service/userService";
import { Spin, Table, Avatar } from "antd";

const UserList = () => {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    getAllUsers()
      .then((users) => {
        setUsers(users);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);
  if (users === null) {
    return <Spin size="large" />;
  }
  const columns = [
    {
      title: "Avatar",
      dataIndex: "avatar",
      key: "avatar",
      render: (text) => <Avatar size={130} src={text} />,
    },
    {
      title: "UserName",
      dataIndex: "first_name",
      key: "first_name",
    },
    {
      title: "UserName",
      dataIndex: "first_name",
      key: "first_name",
    },
    {
      title: "ИНН",
      dataIndex: "inn",
      key: "inn",
    },
    {
      title: "date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "city",
      dataIndex: "city",
      key: "city",
    },
    {
      title: "street",
      dataIndex: "street",
      key: "street",
    },
     {
      title: "Пол",
      dataIndex: "gender",
      key: "gender",
      render:(gen)=> gen === 'male' ? 'Man' : 'Women'
    },
  ];
  return (
    <div>
      <Table dataSource={users} columns={columns} pagination={false} />
    </div>
  );
};

export default UserList;
