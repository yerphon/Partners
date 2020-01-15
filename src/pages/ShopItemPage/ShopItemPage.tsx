import { View, Image, Text } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import { AtDivider } from 'taro-ui'
import './ShopItemPage.scss'
import page_top_img from '../../static/images/page_top_img.jpg'
import page_user_avatar from '../../static/images/page_user_avatar.jpg'
import page_map_img from '../../static/images/page_map_img.jpg'
import Info, { infoList } from '../InfoEditor/info'

var info: Info

class ShopItemPage extends Component<any, any> {
  constructor() {
    super();
    this.state=({
      info: infoList[this.$router.params.postId]
    })
  }

  componentWillMount () {
    //  console.log(this.$router.params.postId)
  }

  render() {
    return <View className='columnBox'>
      <Image className='ShopItemImage'
        src={this.state.info.profileUrl}
      />
      <View className='ShopItemImageRoot '>
        <Text className='Title MarginTop3'>分租 | {this.state.info.title}</Text>
        <Text className='ShopItemCount'>{this.state.info.rental}元/月（押{this.state.info.payment[0]}付{this.state.info.payment[1]}）</Text>
        <View className='rowBox MarginTop3'>
          <Text className='ShopItemIndustry'>{this.state.info.industryOfBusiness}</Text>
          <Text className='ShopItemIndustry MarginLeft3'>{this.state.info._formattedTimeZone()}</Text>
        </View>

        <View className='columnBox'>
          <View className='dividerView MarginTop3' />
          <View className='rowBox MarginTop3'>

            <View className='rowBox Equally alignItemsCenter'>
            <View className='columnBox fullWidth textCenter '>
              <Text className='Text NoWrap'>押{this.state.info.payment[0]}付{this.state.info.payment[1]}</Text>
              <Text className='Text NoWrap'>付款方式</Text>
              </View>
              <View className='upRightDivider holdRight' />
            </View>

            <View className='rowBox Equally alignItemsCenter'>
            <View className='columnBox fullWidth textCenter '>
              <Text className='Text NoWrap'>{(this.state.info.rental / this.state.info.area / 30).toFixed(2)}元/m²/天</Text>
              <Text className='Text NoWrap'>日租金</Text>
            </View>
            <View className='upRightDivider holdRight' />
            </View>
        

            <View className='columnBox fullHeight textCenter Equally'>
              <Text className='Text NoWrap'>{this.state.info.area}m²</Text>
              <Text className='Text NoWrap'>面积</Text>
            </View>
            
          </View>
          <View className='dividerView MarginTop3' />
        </View>

        <Text className='Title MarginTop3'>房源须知</Text>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>商铺类型</Text>
          <Text className='Text MarginLeft5'>{this.state.info.typeOfStore}</Text>
        </View>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>商铺性质</Text>
          <Text className='Text MarginLeft5'>{this.state.info.natureOfStore}</Text>
        </View>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>楼层</Text>
          <Text className='Text MarginLeft5'>{this.state.info.floor}</Text>
        </View>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>面宽</Text>
          <Text className='Text MarginLeft5'>{this.state.info.faceWidth}m</Text>
          <Text className='Text MarginLeft3'>层高</Text>
          <Text className='Text MarginLeft5'>{this.state.info.floorHeight}m</Text>
          <Text className='Text MarginLeft3'>进深</Text>
          <Text className='Text MarginLeft5'>{this.state.info.depth}m</Text>
        </View>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>经营状态</Text>
          <Text className='Text MarginLeft5'>{this.state.info.stateOfBusiness}</Text>
        </View>
        <View className='rowBox MarginTop3'>
          <View className='at-icon at-icon-shopping-bag'></View>
          <Text className='Text MarginLeft3'>经营行业</Text>
          <Text className='Text MarginLeft5'>{this.state.info.industryOfBusiness}</Text>
        </View>
        <View className='dividerView MarginTop3' />
        <Text className='Title MarginTop3'>配套设施</Text>
        <View className='rowBox MarginTop3 justifyContent-Start'>
          <View className='columnBox twentyOfFullWidth alignItemsCenter '>
            <View className='at-icon at-icon-shopping-bag'></View>
            <Text className='Text'>空调</Text>
          </View>
          <View className='columnBox twentyOfFullWidth alignItemsCenter'>
            <View className='at-icon at-icon-shopping-bag'></View>
            <Text className='Text'>停车位</Text>
          </View>
          <View className='columnBox twentyOfFullWidth alignItemsCenter'>
            <View className='at-icon at-icon-shopping-bag'></View>
            <Text className='Text'>空调</Text>
          </View>
          <View className='columnBox twentyOfFullWidth alignItemsCenter'>
            <View className='at-icon at-icon-shopping-bag'></View>
            <Text className='Text'>空调</Text>
          </View>
          <View className='columnBox twentyOfFullWidth alignItemsCenter'>
            <View className='at-icon at-icon-shopping-bag'></View>
            <Text className='Text'>空调</Text>
          </View>
        </View>
        <View className='dividerView MarginTop3' />
        {/*房东个人信息展示*/}
        <View className='rowBox fullWidth MarginTop10'>
          <Image className='ShopItemAvatar'
            src={page_user_avatar}
          />
          <View className='columnBox Start'>
            <Text className='Text Center'>{this.state.info.firstName + (this.state.info.sex == '男' ? '先生' : '女士')} </Text>
            <Text className='Text Center'>已实名</Text>
          </View>
          <View className='rowBox twentyOfFullWidth holdTop holdBottom holdRight '>
            <View className='at-icon at-icon-shopping-bag holdRight MarginRight10'></View>
            <View className='at-icon at-icon-shopping-bag holdRight'></View>
          </View>
        </View>

        {/*房源简介 */}
        <View className='flexBox fullWidth introView MarginTop10'>
          <Text className='Text introTextArea Wrap'>
            {/* 1.本店位于福田区燕南路主干道上，临近1号线科学馆站和2号线燕南站两个地铁站。\n
  2.店铺周边以写字楼和住宅小区为主，上班族多，客流量很旺。\n
  3.店铺面积40平米，直接与业主方签订合约，租金14500元/月（旁边店铺多在二房东手上租的，月租2万元），公司物业，管理规范。\n
  4.店铺可以明火，具备排烟，通上下水，目前我经营了2年水果店，还在经营中，生意稳定。\n
  5.因为本人年纪大了，每天晚上熬夜守店，去批发市场拿货太累，身体吃不消，所以才转让。\n
  6.欢迎实地考察，整转空转都可以，转让费可谈。 */}
            {this.state.info.description}

          </Text>
        </View>
        <View className='dividerView MarginTop10' />
        <Text className='Title MarginTop3'>{this.state.info.address}</Text>
        <Text className='Text MarginTop3'>{this.state.info.district}</Text>
        <Image className='ShopItemMap MarginTop10'
          src={page_map_img}
        />
        <View className='dividerView MarginTop5' />
        <Text className='Text MarginTop3 Bottom textCenter'>我也是有底线的</Text>
      </View>
    </View>
  }
}

export default ShopItemPage;
