# 中控协议 API 文档

本文档用于运行于电视/广告机上的显示端的控制协议，便于与中控系统集成，支持websocket和UDP。

## HOST路径
- **HOST + PORT**: `http://192.168.1.10:9393`

```替换IP为您自己机器的IP```

## 连接信息
- **路径**: `/ws`
- **协议**: WebSocket
- **认证**: 连接后需要立即发送认证ACCESS_TOKEN

```也可直接通过UDP协议连接9393端口直接发送UDP包，便于与中控集成```

以上ACCESS_TOKEN请在设备详情界面获取

![device_access_token](device_access_token.jpg)

## 消息格式
所有消息均为JSON格式，遵循RpcCmd结构:
```json
{
  "method": "命令方法",
  "params": {
    "t": "消息类型",
    "idx": "消息ID(可选)",
    "p": "参数(可选)",
    "v": "值(可选)"
  }
}
```

## 消息类型(t)
| 类型 | 描述 |
|------|------|
| q    | 请求 |
| s    | 成功响应 |
| se   | 错误响应 |
| sd   | 已处理的响应 |

## 命令列表

### 1. 设备认证 (lanAuth)
- **方法**: `lanAuth`
- **参数**:
  ```json
  {
    "method": "lanAuth",
    "params": {
      "t": "q",
      "p": "设备凭证"
    }
  }
  ```
- **成功响应**:
  ```json
  {
    "method": "lanAuth",
    "params": {
      "t": "s",
      "v": "OK"
    }
  }
  ```
- **失败响应**:
  ```json
  {
    "method": "lanAuth",
    "params": {
      "t": "se",
      "v": "错误信息"
    }
  }
  ```

### 2. 上报设备属性 (postAttrs)
- **方法**: `postAttrs`
- **参数**:
  ```json
  {
    "method": "postAttrs",
    "params": {
      "t": "q",
      "v": {
        "属性1": "值1",
        "属性2": "值2"
      }
    }
  }
  ```
- **响应**:
  ```json
  {
    "method": "postAttrs",
    "params": {
      "t": "s",
      "v": "OK"
    }
  }
  ```

### 3. 服务器到设备RPC命令
- **请求格式**:
  ```json
  {
    "method": "命令名",
    "params": {
      "t": "q",
      "idx": 123,  // 唯一请求ID
      "p": "参数",
      "v": "值"
    }
  }
  ```
- **设备响应格式**:
  ```json
  {
    "method": "命令名",
    "params": {
      "t": "s",  // 或 "se" 表示错误
      "idx": 123, // 与请求ID一致
      "v": "响应值"
    }
  }
  ```

### 支持的RPC命令

#### ping (连通性测试)
- **请求**:
  ```json
  {
    "method": "ping",
    "params": {"t": "q"}
  }
  ```
- **响应**:
  ```json
  {
    "method": "ping",
    "params": {
      "t": "s",
      "v": "pong"
    }
  }
  ```

#### getPlayerStatus (获取播放器状态)
- **响应**:
  ```json
  {
    "ver": "版本号",
    "info": "设备信息",
    "curTs": "当前时间戳",
    "curMHCast": "当前节目描述",
    "curPlay": "当前播放信息",
    "taskLen": "任务数量",
    "playTaskList": "播放任务列表",
    "httpServerInfo": "HTTP服务器信息"
  }
  ```

#### getScreenshot (获取屏幕截图)
- **请求**:
  ```json
  {
    "method": "getScreenshot",
    "params": {
      "t": "q",
      "v": 49000  // 最大字节数
    }
  }
  ```
- **响应**:
  ```json
  {
    "method": "getScreenshot",
    "params": {
      "t": "s",
      "v": "base64图片数据"
    }
  }
  ```

#### update_cast (更新节目)
- **触发事件**: 更新设备上的节目信息

#### updateDevice (更新设备信息)
- **触发事件**: 刷新设备信息

#### settings (设备设置)
- 读取设置:
  ```json
  {
    "method": "settings",
    "params": {
      "t": "q",
      "p": "设置项名称"
    }
  }
  ```
- 更新设置:
  ```json
  {
    "method": "settings",
    "params": {
      "t": "qs",  // 设置请求
      "p": "设置项名称",
      "v": "设置值"
    }
  }
  ```

#### remoter (遥控器事件)
- **请求**:
  ```json
  {
    "method": "remoter",
    "params": {
      "t": "qs",
      "p": "按键类型",
      "v": true
    }
  }
  ```
- **支持的按键类型**:
  - "up", "down", "left", "right"
  - "select", "back"
  - "0"-"9"
  - "backward", "forward"

#### installApp (安装应用)
- **请求**:
  ```json
  {
    "method": "installApp",
    "params": {
      "t": "qs",
      "p": "info",
      "v": {
        "url": "应用下载URL",
        "desc": "应用描述"
      }
    }
  }
  ```

## 连接生命周期
1. 建立WebSocket连接
2. 10秒内必须发送`lanAuth`认证
3. 认证成功后可以进行其他操作
4. 断开连接后设备会被标记为离线状态

## 错误处理
- 命令不支持: 
  ```json
  {
    "params": {
      "t": "se",
      "p": "NOT_SUPPORT"
    }
  }
  ```
- 认证失败: 
  ```json
  {
    "params": {
      "t": "se",
      "v": "错误信息"
    }
  }
  ```
- 请求超时: 30秒无响应视为超时