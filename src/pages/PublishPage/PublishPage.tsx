import { View,Text } from '@tarojs/components';
import { AtDivider} from 'taro-ui'
import Taro, { Component } from '@tarojs/taro'
import './PublishPage.scss'


class PublishPage extends Component {
  constructor() {
    super();
  }

  render() {
    return <View className='columnBox'>

            <View className='noticeView'>
              <View className='Start End'>
            <View className='at-icon at-icon-bell'></View>
              <Text className='noticeText'>温馨提示：请正确选择发布信息的分类，分类错误会导致信息违规下架。</Text> 
            </View>
            </View>
            <View className='dividerView ' />
            <View className='rowBox requirementClass alignItemsCenter' onClick={() => {
                Taro.navigateTo({
                  url: '/pages/InfoEditor/InfoEditor'
                })
              }} >
            <View className='at-icon at-icon-shopping-bag' /> 
            <Text className='Text Start'>商铺分租</Text>
            <View className='at-icon at-icon-chevron-right holdRight'/> 
            </View>
            <AtDivider className='divider ' />
            <View className='rowBox requirementClass alignItemsCenter'>
            <View className='at-icon at-icon-shopping-bag' /> 
            <Text className='Text Start'>合伙经营</Text>
            <View className='at-icon at-icon-chevron-right holdRight'/> 
            </View>
            <AtDivider className='divider ' />
    </View>
  }
}

export default PublishPage;
