import { PrismaClient, Role } from "@prisma/client";

export async function seedUsers(prisma: PrismaClient) {
  console.log("👤 Seeding users...");

  // 1. Upsert Admin User to ensure password/role is set
  await prisma.user.upsert({
    where: { email: "admin@soundwave.com" },
    update: {
      hashedPassword:
        "$2b$10$JI0tw9aufWF6pGRKc0rpTuJ2Cf7MdOYUrMrB9JJYxRdVGM7TnZ9zQW", // admin123
      role: Role.ADMIN,
    },
    create: {
      id: "user_admin",
      name: "Admin",
      email: "admin@soundwave.com",
      role: Role.ADMIN,
      hashedPassword:
        "$2b$10$JI0tw9aufWF6pGRKc0rpTuJ2Cf7MdOYUrMrB9JJYxRdVGM7TnZ9zQW", // admin123
    },
  });

  // 2. Create other users if not exist
  await prisma.user.createMany({
    data: [
      {
        id: "user_artist1",
        name: "Luna Echo",
        email: "luna@soundwave.com",
      },
      {
        id: "user_artist2",
        name: "Nova Beats",
        email: "nova@soundwave.com",
      },
      {
        id: "user_fan1",
        name: "Aria Listener",
        email: "aria@soundwave.com",
      },
      {
        id: "user_listener_01",
        name: "Mai Anh",
        email: "listener01@soundwave.test",
      },
      {
        id: "user_listener_02",
        name: "Gia Huy",
        email: "listener02@soundwave.test",
      },
      {
        id: "user_listener_03",
        name: "Bảo Ngọc",
        email: "listener03@soundwave.test",
      },
      {
        id: "user_listener_04",
        name: "Đức Minh",
        email: "listener04@soundwave.test",
      },
      {
        id: "user_listener_05",
        name: "Khánh Linh",
        email: "listener05@soundwave.test",
      },
      {
        id: "user_listener_06",
        name: "Tuấn Kiệt",
        email: "listener06@soundwave.test",
      },
      {
        id: "user_listener_07",
        name: "Hà My",
        email: "listener07@soundwave.test",
      },
      {
        id: "user_listener_08",
        name: "Quang Vinh",
        email: "listener08@soundwave.test",
      },
      {
        id: "user_listener_09",
        name: "Yến Nhi",
        email: "listener09@soundwave.test",
      },
      {
        id: "user_listener_10",
        name: "Hoàng Nam",
        email: "listener10@soundwave.test",
      },
      {
        id: "user_listener_11",
        name: "Thảo Vy",
        email: "listener11@soundwave.test",
      },
      {
        id: "user_listener_12",
        name: "Phúc An",
        email: "listener12@soundwave.test",
      },
    ],
    skipDuplicates: true,
  });
}
