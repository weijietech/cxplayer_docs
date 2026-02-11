联屏播放可以实现一组电视联合播放一个节目，实现拼接屏的效果，比传统的分屏器实现方式，更能充分利用每台电视的分辨率，显示更清晰。
![multi_play](multi_play.jpg)

实现联屏播放，需要执行以下几个步骤  

## 创建组合屏
* 首先按照正常流程绑定设备;
* 创建节目分组，然后将分组设置为组合屏；
![group_screen_detail](group_screen_detail.jpg)

* 组合屏的每个设备按照在组合屏的位置，设置好设备标签，这非常重要；
![group_screen_label](group_screen_label.jpg)


## 创建节目
如需实现联屏播放，目前需要手动将需要播放的图片或视频使用图片和视频切割工具切割成多张小图片或视频，然后将这些图片或视频按照顺序，制作为节目组。以三联屏为例，需要制作3个节目，投放到3个设备。

点击节目详情界面右上角的设置图片，然后在更多节目配置界面，设置节目标签和节目分组
![cast_label_setting](cast_label_setting.jpg)


最终效果如下：
![cast_group](cast_group.jpg)


## 投放节目
点击设备分组列表的投放按钮进行投放，选择设备分组，然后选择上面创建好的组合屏
![group_cast_cast](group_cast_cast.jpg)


![sync_play_cast](sync_play_cast.png)  

在投放弹窗中点击更多参数，进入“起止时间/优先级/播放模式”设置。

在播放模式中选择“同步播放”，确认后即可实现联屏播放。

![sync_play_set](sync_play_set.png)  

这样相同标签的设备就会下载相同标签的节目。
