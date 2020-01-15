import { View, Text } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './Footer.scss'

class Footer extends Component<any, any> {
  constructor(props) {
    super(props)
  }


  //全局样式
  static options = {
    addGlobalClass: true
  }

  
  render() {
    return <View className='rowBox fullHeight fullWidth' >

        <View className='columnBox twentyOfFullWidth fullHeight' onClick={() => this.props.onChange(0)}>
          <View className='columnBox alignItemsCenter Center'>
            <View className='at-icon at-icon-home'></View>
            <Text className='Text'>租铺</Text>
          </View>
        </View>

        <View className='columnBox twentyOfFullWidth fullHeight Center' onClick={() => {
          Taro.navigateTo({
            url: '/pages/PublishPage/PublishPage'
          })
        }} >
          <View className='columnBox alignItemsCenter Center'>
            <View className='at-icon at-icon-home'></View>
            <Text className='Text'>发铺源</Text>
          </View>
        </View>

        <View className='columnBox twentyOfFullWidth fullHeight alignSelfEnd' onClick={() => this.props.onChange(1)}>
          <View className='columnBox alignItemsCenter Center'>
            <View className='at-icon at-icon-home'></View>
            <Text className='Text'>我的</Text>
          </View>
        </View>
      </View>
  }
}

export default Footer;
