import { View, Text, Image } from '@tarojs/components';
import { AtDivider, AtButton } from 'taro-ui'
import Taro, { Component } from '@tarojs/taro'
import './MinePage.scss'
import page_user_avatar from '../../static/images/page_user_avatar.jpg'



class MinePage extends Component<any, any> {
    constructor() {
        super();
    }

    render() {
        return <View className='columnBox backView' style={'min-height:' +(Taro.getSystemInfoSync().screenHeight-80)+'px'}>
            <View className='MinewhiteView'>
                <Image className='MineAvatar'
                    src={page_user_avatar}
                />
                <Text>Bruce</Text>
            </View>

            <View className='whiteView columnBox'>
            <View className='rowBox requirementClass alignItemsCenter' onClick={() => {
                    Taro.navigateTo({
                        url: '/pages/releasePage/releasePage'
                    })
                }} >
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>我的发布</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
                <View className='dividerView' />
                <View className='rowBox requirementClass alignItemsCenter' onClick={() => {
                    Taro.navigateTo({
                        url: '/pages/favoritePage/favoritePage'
                    })
                }} >
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>我的收藏</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
                <View className='dividerView' />
                <View className='rowBox requirementClass alignItemsCenter' onClick={() => {
                    Taro.navigateTo({
                        url: '/pages/historyPage/historyPage'
                    })
                }}>
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>浏览记录</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
            </View>

            <View className='whiteView MarginTop3 '>
                <View className='rowBox requirementClass alignItemsCenter' onClick={() => {
                    Taro.navigateTo({
                        url: '/pages/InfoEditor/InfoEditor'
                    })
                }} >
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>联系客服</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
                <View className='dividerView' />
                <View className='rowBox requirementClass alignItemsCenter'>
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>意见反馈</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
                <View className='dividerView' />
                <View className='rowBox requirementClass alignItemsCenter'>
                    <View className='at-icon at-icon-shopping-bag' />
                    <Text className='Text Start'>关于我们</Text>
                    <View className='at-icon at-icon-chevron-right holdRight' />
                </View>
            </View>

            <View className='flexBox fullWidth MarginTop10 alignItemsCenter justifyContent-Center'  >
                <AtButton className='' type='primary' size='normal'>退出登陆</AtButton>
            </View>
        </View>
    }
}

export default MinePage;
