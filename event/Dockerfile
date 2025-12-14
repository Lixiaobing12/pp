# 使用一个基础镜像，这里选择 oven/bun 镜像，它已经包含了 Bun 运行时
FROM oven/bun

# 设置工作目录
WORKDIR /app

# 将项目代码复制到容器内的工作目录
COPY . .

# 安装项目依赖（如果在本地没有提前安装）
RUN bun install

# 构建项目（如果有构建步骤，例如使用 bun build）
# RUN bun build

# 定义容器启动时执行的命令，根据你的项目启动方式修改
CMD ["bun", "run", "index.ts"]