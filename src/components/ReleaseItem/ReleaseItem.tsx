import { View, Button } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './releaseItem.scss'
import ShopItem from '../ShopItem/ShopItem'
import Info, { infoList } from '../../pages/InfoEditor/info'
import { AtModal, AtModalHeader, AtModalContent, AtModalAction } from "taro-ui"

class ReleaseItem extends Component<any, any> {
  //全局样式
  static options = {
    addGlobalClass: true
  }

  constructor(props) {
    super(props)
  }


  render() {
    return <View className='columnBox'>
      <ShopItem info={this.props.info} onClick={() => {
        Taro.navigateTo({
          url: '/pages/ShopItemPage/ShopItemPage?postId=' + encodeURIComponent(JSON.stringify(this.props.info.postId)),
        })
      }} />
      <View className='dividerView' />
      <View className='rowBox'>
        <Button size='mini' type='primary' onClick={() => { console.log('click') }}>编辑</Button>
        <Button size='mini' type='primary' onClick={() => {
          Taro.showModal({
            title: '警告',
            content: '删除后则无法恢复！',
            confirmText: '删除',
            success(res){
              if (res.confirm) {
                console.log('用户点击删除')
              } else if (res.cancel) {
                console.log('用户点击取消')
              }
            }
          })
            .then(res => console.log(res.confirm, res.cancel))
        }}>删除</Button>
      </View>
    </View>
  }
}

export default ReleaseItem;
