import { View, Image, Text } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './ShopItem.scss'
import Info from '../../pages/InfoEditor/info'
import page_home_banner_1 from '../../static/images/page_home_banner_1.png'

class ShopItem extends Component<any, any> {
  //全局样式
  static options = {
    addGlobalClass: true
  }

  constructor(props) {
    super(props)
  }


  render() {
    const info: Info = this.props.info
    return <View className='ShopItemRoot rowBox fullWidth' onClick={this.props.onClick ? this.props.onClick : () => { }}>
      <Image className='ShopItemImage'
        src={info.profileUrl}
      />
      <View className='columnBox fullWidth' style='flex: 1;'>
        <View className='rowBox fullWidth NoWrap'>
          <Text className='ShopItemTitle MarginLeft3 '>出租 | </Text>
          <View className='columnBox fullWidth'>
            <Text className='ShopItemTitle Wrap'>{info.title}</Text>
            <View className='rowBox fullWidth'>
              <Text className='ShopItemArea'>{info.area}㎡</Text>
              <Text className='ShopItemArea PaddingLeft3'>{info.district}</Text>
              <Text className='ShopItemArea PaddingLeft3'>距清湖站0.8km</Text>
            </View>
            <View className='rowBox fullWidth'>
              <View className='rowBox fullWidth alignItemsCenter NoWrap'>
                <Text className='ShopItemIndustry'>{info.industryOfBusiness}</Text>
  <Text className='ShopItemIndustry MarginLeft3'>{info._formattedTimeZone()}</Text>
              </View>
              <View className='columnBox fullWidth'>
                <Text className='ShopItemCount'>{info.rental}</Text>
              </View>
              <Text className='ShopItemArea NoWrap'>元/月</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  }
}

export default ShopItem;
