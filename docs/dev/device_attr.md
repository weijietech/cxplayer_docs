# 设备属性 API 文档

## 属性接口

### HTTP接口
```curl -v -X POST --data "{"temperature":35,"humidity":60}" https://www.server.com:9292/api/v1/$ACCESS_TOKEN/attributes --header "Content-Type:application/json"```


### MQTT接口
```mosquitto_pub -d -q 1 -h "www.cxplayer.com" -p "9796" -t "v1/devices/me/attributes" -u "$ACCESS_TOKEN" -m {"temperature":25}```

## 遥测数据接口

### HTTP接口
```curl -v -X POST --data "{"temperature":35,"humidity":60}" https://www.server.com:9292/api/v1/$ACCESS_TOKEN/telemetry --header "Content-Type:application/json"```


### MQTT接口
```mosquitto_pub -d -q 1 -h "www.cxplayer.com" -p "9796" -t "v1/devices/me/telemetry" -u "$ACCESS_TOKEN" -m {"temperature":25}```

以上ACCESS_TOKEN请在设备详情界面获取

![device_access_token](device_access_token.jpg)