import Taro, { Component,Config } from '@tarojs/taro'
import { View } from '@tarojs/components'
import './home.scss'
import Footer from '../../components/Footer/Footer'
import IndexPage from '../../components/IndexPage/IndexPage'
import MinePage from '../../components/MinePage/MinePage'
import { set as setGlobalData, get as getGlobalData } from '../../global_data'

export default class Home extends Component<any, any> {

  constructor(props) {
    super(props)
    this.state = ({
      page: getGlobalData('page'),
      child:null,
    })
    console.log('home.ts')
  }

  componentDidShow(){

  }

  onPageScroll(e) {
    this.indexPage.onPageScroll(e)
  }

    /**
   * 指定config的类型声明为: Taro.Config
   *
   * 由于 typescript 对于 object 类型推导只能推出 Key 的基本类型
   * 对于像 navigationBarTextStyle: 'black' 这样的推导出的类型是 string
   * 提示和声明 navigationBarTextStyle: 'black' | 'white' 类型冲突, 需要显示声明类型
   */
  config: Config = {
    navigationBarTitleText: '首页'
  }

  indexPage:any;

  //切换页面
  changePage = (nowPage) => {
    setGlobalData('page', nowPage)
    this.setState({
      page: nowPage
    })
  }

  static options = {
    addGlobalClass: true
  }

  refIndex=(node)=>this.indexPage = node

  render() {
    console.log('home render')
    return (
      <View className='columnBox fullWidth alignItemsCenter'>
        <View className='fullWidth'>
          <View className={this.state.page == 0 ? 'View-inline' : 'View-hidden'}>
            <IndexPage ref={this.refIndex}/>
            <View className='bottomView'></View>
          </View>
          <View className={this.state.page == 1 ? 'View-inline' : 'View-hidden'}>
            <MinePage />
          </View>
        </View>
        <View className='fullWidth footerView'>
          <Footer onChange={this.changePage} />
        </View>
   
      </View>
    )
  }
}
