import React, { useState } from 'react';

type User = {
  name: string;
};

export default function B1() {
  const [user] = useState<User>({ name: "Đào Trí Đức" });
  return (
    <div>
      <p>Họ và tên: {user.name}</p>
    </div>
  );
}
