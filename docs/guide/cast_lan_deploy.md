私有化部署不依赖云端服务器，可视为单机软件，可用于保密性要求严格的企事业单位，或者是无连接互联网条件的场景。

私有化部署与通过联网账号进行联网投放的使用步骤类似，首先将显示端安装到电视或其他显示设备上，但是管理端不能使用Web版本，需要使用APP版本，Android、Windows、Linux等系统均支持，下面以在Windows上运行管理端为例。

首先打开管理端，Windows上双击manhattan.exe文件，如果有以下窗口弹出，请***务必***点击“允许”按钮
![alt text](local_allow.jpg)

首先开启本地管理服务，先切换到“本地管理”标签，如不是绿色的正在运行图标，请点击开启
![local_start](local_start.jpg)
开启后，将会显示绿色的正在运行图标
![local_started](local_started.jpg)

开启后将得到管理端的IP地址，然后移步显示端，在显示端配置好管理端的地址  
正常情况下，在同一个内网内，打开显示端的蓝色主界面，会自动发现管理端，并进行配置，如自动发现失败，则需要手动配置好管理端的IP地址，这样显示端才能连接上管理端进行节目同步

![player_lan_not_config](player_lan_not_config.jpg)

输入管理端的IP地址，然后点击确认
![alt text](local_lan_config.jpg)

如果正常连接上管理端，此时显示端的设备动态码会获取到，如下图所示
![alt text](local_ddc_get.jpg)

如果管理端开启了自动绑定功能，则管理端将自动绑定该设备，在管理端会显示出该设备，说明绑定成功
![alt text](local_device_bind.jpg)

如果没有自动绑定，请点击管理端设备界面右下角的“绑定新设备”按钮，输入设备上显示的动态码进行绑定

![player_lan_connected](player_lan_connected.jpg)

与联网投放一样，进行本地节目编辑和投放即可。
