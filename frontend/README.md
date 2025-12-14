### cyclex-pc-2.0 文档

本项目采用nextjs@15进行开发

1. 安装依赖
```
npm install
```

2. 运行项目
```
npm run dev
```

3. 编译项目
```
npm run build
```

4.部署项目

目前在服务器docker部署（需要替换开发自己的docker仓库） 部署指令：
```
docker buildx build --platform linux/amd64 -t ***/cyclexv2:amd64 --load .

docker push ***/cyclexv2:amd64
```

在服务器上运行：

```
cd /www/wwwroot/front_docker

make nextjs

```