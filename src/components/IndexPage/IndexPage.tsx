import Taro, { Component } from '@tarojs/taro'
import { AtList, AtListItem } from 'taro-ui'
import { View, Swiper, Image, SwiperItem, Text, Input, ScrollView } from '@tarojs/components'
import './IndexPage.scss'
import TaroRegionPicker from '../RegionPicker/RegionPicker'
import page_home_banner_1 from '../../static/images/page_home_banner_1.png'
import Info, { infoList,preCondition } from '../../pages/InfoEditor/info'
import ShopItem from '../ShopItem/ShopItem'


var query;

class IndexPage extends Component<any, any> {

    constructor(props) {
        super(props)
        this.state = {
            //搜索框文字
            searchViewValue: '你想租哪？',
            //定位城市
            city: '深圳',
            //当前打开的Filter类型
            optionViewOpened: null,
            //Filter是否吸顶
            fixedNav: false,
            //顶部View的高度
            topViewHeight: 0,
            //View的总高度
            rootViewHeight: 0,
            //Filter的高度
            filterViewHeight: 0,
            //Filter条件(district,rental,industry,payment,periods)
            filterCondition: new Map(),
            infoList: infoList,
            filteredList: infoList
        }
        this.state.filterCondition.set('district', '全深圳')
        this.state.filterCondition.set('rental', preCondition)
        this.state.filterCondition.set('industryOfBusiness', preCondition)
        this.state.filterCondition.set('payment', preCondition)
        this.state.filterCondition.set('periods', preCondition)
    }


    static options = {
        addGlobalClass: true
    }

    componentWillReceiveProps(nextProps) {
        console.log('componentWillReceiveProps ' + nextProps)
    }
    componentWillMount() {
        Taro.getLocation({
            type: 'gcj02',
            success (res) {
              console.log(res)
            }
           })
    }


    componentDidMount() {
        console.log('componentDidMount')
        if (process.env.TARO_ENV === 'h5') {
            query = Taro.createSelectorQuery().in(this)
        } else {
            query = Taro.createSelectorQuery().in(this.$scope)
        }

        //查询高度
        query.select('#topView').boundingClientRect((rect) => {
            this.setState({
                topViewHeight: rect.height
            })
        }).exec()

        //全局高度
        // query.select('#rootView').boundingClientRect((rect) => {
        //     this.setState({
        //         rootViewHeight: rect.height
        //     })
        // }).exec()

        //屏幕高度
        this.setState({
            screenHeight: Taro.getSystemInfoSync().screenHeight
        })

        //filter高度
        query.select('#filterView').boundingClientRect((rect) => {
            this.setState({
                filterViewHeight: rect.height
            })
        }).exec()
    }

    componentWillUnmount() { }

    //当IndexPage从栈底弹出来到前端
    componentDidShow() {
        console.log('componentDidShow index')
        this.setState({
            filteredList: infoList
        })
    }

    componentDidHide() { }

    onGetRegion(region) {
        // 参数region为选择的省市区
        this.setState({
            city: region
        })
    }


    closeOptionView() {
        this.setState({
            optionViewOpened: null,
        })
    }

    //监听页面滚动，吸顶效果
    onPageScroll(e) {
        //滑动超过topView的时候，filterView固定
        if (e.scrollTop >= this.state.topViewHeight) {
            this.setState({
                fixedNav: true
            })
        } else {
            this.setState({
                fixedNav: false
            })
        }
    }

    //Filter的点击事件
    handleOptionClick = (optionId) => {

        //如果下拉菜单被打开了
        if (this.state.optionViewOpened) {
            //如果点击的选项跟当前选项不同
            if (this.state.optionViewOpened != optionId) {
                this.setState({
                    optionViewOpened: optionId,
                })
                return
            }
            //点击的选项是当前打开的选项，则关闭当前选项
            this.closeOptionView()
            return
        }

        //当前下拉菜单未被打开，
        if (!this.state.fixedNav) Taro.pageScrollTo({
            scrollTop: this.state.topViewHeight
        })
        //打开点击的下拉选项框
        this.setState({
            optionViewOpened: optionId,
        })
    }


    handleOptionListItemClick = (optionId, value) => {
        console.log('handleOptionListItemClick')
        this.state.filterCondition.set(optionId, value)
        this.forceUpdate();
        this.closeOptionView()
        //接下来开始刷新数据
        let filteredList = infoList.filter(item => {
            //筛选对应城区
            let district
            if ((district = this.state.filterCondition.get('district')) != '全' + this.state.city) {
                if (item.district[1][2] == district) {

                } else {
                    return false
                }
            }
            //筛选租金范围内的
            let rental = this.state.filterCondition.get('rental')
            if (rental != preCondition) {
                if (rental[0] <= item.rental && item.rental <= rental[1]) {

                } else {
                    return false
                }
            }

            //筛选行业范围内的
            let industry = this.state.filterCondition.get('industryOfBusiness')
            if (industry != preCondition) {
                if (industry == item.industryOfBusiness) {

                } else {
                    return false
                }
            }

            //筛选付款方式范围内的
            let payment = this.state.filterCondition.get('payment')
            if (payment != preCondition) {
                if (payment[0] == item.payment[0] && payment[1] == item.payment[1]) {

                } else {
                    return false
                }
            }

            //筛选租期范围内的
            let periods = this.state.filterCondition.get('periods')
            if (periods != preCondition) {
                if (periods == item.periods) {

                } else {
                    return false
                }
            }
            return true
        })

        this.setState({ filteredList: filteredList })
    }

    //ShopList的onTouchStart事件
    handleShopViewTouch = e => {
        if (this.state.fixedNav) {
            if (this.state.optionViewOpened) {
                e.stopPropagation();
                return true;
            } else {
                return false;
            }
        }
        else {
            e.stopPropagation();
        }
    }

    render() {
        const scrollViewHeight = this.state.rootViewHeight == 0 ? {} : { height: this.state.rootViewHeight + 'px' }
        const filterParentHeight = this.state.filterViewHeight == 0 ? {} : { height: this.state.filterViewHeight + 'px' }
        console.log('检测')
        console.log(this.state.filteredList)
        let infos
        if (Array.isArray(this.state.filteredList) && this.state.filteredList.length > 0) {
            infos = this.state.filteredList.map((infoItem: Info) =>
                <ShopItem key={infoItem.postId} info={infoItem} onClick={() => {
                    Taro.navigateTo({
                        url: '/pages/ShopItemPage/ShopItemPage?postId=' + encodeURIComponent(infoItem.postId)
                    })
                }} />
            );
        }
        let minHeight = this.state.screenHeight + parseInt(this.state.topViewHeight)
        return <ScrollView
            id='rootView'
            //iOS 点击顶部状态栏、安卓双击标题栏时，滚动条返回顶部，只支持竖向
            enableBackToTop
            //允许纵向滚动
            scrollY={true}
        //设置整个View为ScrollView的高度
        >
            <View className='columnBox' style={'min-height:' + minHeight + 'px'}>
                <View id='topView' className='fullWidth'>
                    {/*搜索框*/}
                    <View className='rowBox fullWidth searchBarView'>
                        <View className='rowBox fullWidth searchBar'>
                            {/*搜索图标*/}
                            <View className='rowBox fullWidth searchIcon'>
                                <View className='at-icon at-icon-search'></View>
                            </View>
                            {/*搜索输入框*/}
                            <Input className='searchInput' type='text' placeholder={this.state.searchViewValue} maxLength={10} onClick={() => {
                                console.log('navigateTo')
                                Taro.navigateTo({
                                    url: '/pages/SearchPage/SearchPage'
                                })
                            }} />
                        </View>
                        {/*地区选择按钮*/}
                        <View className='searchPlace'>
                            <TaroRegionPicker className='rowBox fullWidth fullHeight alignItemsCenter justifyContent-Center ' displayMode='City' placeholder='定位' onGetRegion={this.onGetRegion.bind(this)} >
                                <View className='at-icon at-icon-map-pin'></View>
                            </TaroRegionPicker>
                        </View>
                    </View>

                    {/*广告横幅，自动切换*/}
                    <View className='fullWidth Top'>
                        <Swiper
                            className='fullWidth'
                            //指示点颜色
                            indicatorColor='#999'
                            //当前选中的指示点颜色
                            indicatorActiveColor='#333'
                            //是否采用衔接滑动
                            circular
                            //是否显示面板指示点
                            indicatorDots
                            //是否自动切换
                            autoplay>
                            <SwiperItem className='swiperItem'>
                                <Image
                                    className='swiperImage'
                                    src={page_home_banner_1}
                                />
                            </SwiperItem>
                            <SwiperItem className='swiperItem'>
                                <Image
                                    className='swiperImage'
                                    src='https://img.alicdn.com/simba/img/TB1MwiyX.Y1gK0jSZFCSuwwqXXa.jpg'
                                />
                            </SwiperItem>
                            <SwiperItem className='swiperItem'>
                                <Image
                                    className='swiperImage'
                                    src='https://imgcps.jd.com/ling/100008104346/5q-P5LiA5Y2w54ix5LiK5q2k5Yi7/54iG5qy-6ZmQ5pe26ZmQ6YePNeaKmA/p-5bd8253082acdd181d02f9ee/5b746ed8.jpg'
                                />
                            </SwiperItem>
                        </Swiper>
                    </View>
                    <View className='fullWidth'>
                        <Text className='Title Start'>为你推荐商铺</Text>
                    </View>
                </View>
                {/*筛选Bar */}
                <View style={filterParentHeight}>
                    <View id='filterView' className={this.state.fixedNav ? 'filterViewFixed ' : 'fullWidth' /*判断是否需要吸顶 */} >
                        <View className='rowBox fullWidth filter'>

                            <View className='filterItem' onClick={() => {
                                this.handleOptionClick('district')
                            }}>
                                <Text className='primaryColor '>{this.state.filterCondition.get('district')}</Text>
                                <View className='at-icon at-icon-chevron-down'></View>
                            </View>

                            <View className='filterItem' onClick={() => {
                                this.handleOptionClick('rental')
                            }}>
                                <Text className={this.state.filterCondition.get('rental') == preCondition ? 'Text' : 'primaryColor'}>{this.state.filterCondition.get('rental')==preCondition?'租金':this.state.filterCondition.get('rental')}</Text>
                                <View className='at-icon at-icon-chevron-down'></View>
                            </View>

                            <View className='filterItem' onClick={() => {
                                this.handleOptionClick('industryOfBusiness')
                            }}>
                                <Text className={this.state.filterCondition.get('industryOfBusiness') == preCondition ? 'Text' : 'primaryColor'}>{this.state.filterCondition.get('industryOfBusiness')==preCondition?'行业':this.state.filterCondition.get('industryOfBusiness')}</Text>
                                <View className='at-icon at-icon-chevron-down'></View>
                            </View>

                            <View className='filterItem' onClick={() => {
                                this.handleOptionClick('payment')
                            }}>
                                <Text className={this.state.filterCondition.get('payment') == preCondition ? 'Text' : 'primaryColor'}>{this.state.filterCondition.get('payment')==preCondition?'付款':this.state.filterCondition.get('payment')}</Text>
                                <View className='at-icon at-icon-chevron-down'></View>
                            </View>

                            <View className='filterItem' onClick={() => {
                                this.handleOptionClick('periods')
                            }}>
                                <Text className={this.state.filterCondition.get('periods') == preCondition ? 'Text' : 'primaryColor'}>{this.state.filterCondition.get('periods')==preCondition?'租期':this.state.filterCondition.get('periods')}</Text>
                                <View className='at-icon at-icon-chevron-down'></View>
                            </View>

                            <View className='flexBox'>
                                <View className='at-icon at-icon-arrow-up Center'></View>
                            </View>
                        </View>

                        <View className='dividerView MarginTop3' />
                        {/*筛选Bar下拉框*/}
                        <View className={this.state.optionViewOpened == 'district' ? 'optionView' : 'View-hidden' /*判断是否打开了下拉框 */} >
                            <AtList
                                hasBorder={false}>
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('district', '全' + this.state.city) }}
                                    title={'全' + this.state.city}
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('district', '宝安区') }}
                                    title='宝安区'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('district', '南山区') }}
                                    title='南山区'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('district', '福田区') }}
                                    title='福田区'
                                    hasBorder={false}
                                />
                            </AtList>
                        </View>

                        <View className={this.state.optionViewOpened == 'rental' ? 'optionView' : 'View-hidden' /*判断是否打开了下拉框 */} >
                            <AtList
                                hasBorder={false}>
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('rental', preCondition) }}
                                    title={preCondition}
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('rental', [0, 1000]) }}
                                    title='0-1000'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('rental', [1000, 3000]) }}
                                    title='1000-3000'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('rental', [3000, 5000]) }}
                                    title='3000-5000'
                                    hasBorder={false}
                                />
                            </AtList>
                        </View>

                        <View className={this.state.optionViewOpened == 'industryOfBusiness' ? 'optionView' : 'View-hidden' /*判断是否打开了下拉框 */} >
                            <AtList
                                hasBorder={false}>
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('industryOfBusiness', preCondition) }}
                                    title={preCondition}
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('industryOfBusiness', '餐饮') }}
                                    title='餐饮'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('industryOfBusiness', '体育') }}
                                    title='体育'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('industryOfBusiness', '办公') }}
                                    title='办公'
                                    hasBorder={false}
                                />
                            </AtList>
                        </View>

                        <View className={this.state.optionViewOpened == 'payment' ? 'optionView' : 'View-hidden' /*判断是否打开了下拉框 */} >
                            <AtList
                                hasBorder={false}>
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('payment', preCondition) }}
                                    title={preCondition}
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('payment', [1, 1]) }}
                                    title='押一付一'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('payment', [1, 2]) }}
                                    title='押一付二'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('payment', [1, 3]) }}
                                    title='押一付三'
                                    hasBorder={false}
                                />
                            </AtList>
                        </View>

                        <View className={this.state.optionViewOpened == 'periods' ? 'optionView' : 'View-hidden' /*判断是否打开了下拉框 */} >
                            <AtList
                                hasBorder={false}>
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('periods', preCondition) }}
                                    title={preCondition}
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('periods', 1) }}
                                    title='一年'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('periods', 2) }}
                                    title='两年'
                                    hasBorder={false}
                                />
                                <AtListItem
                                    onClick={() => { this.handleOptionListItemClick('periods', 3) }}
                                    title='三年'
                                    hasBorder={false}
                                />
                            </AtList>
                        </View>

                    </View>
                </View>

                {/*商铺列表 */}
                <View className='fullWidth fullHeight'>
                    <View className='columnBox'>
                        <View
                            className={this.state.optionViewOpened ? 'shade' : 'View-hidden' /*当筛选框弹出来时，该阴影展示*/}
                            onTouchStart={this.handleShopViewTouch} />
                        {infos}
                    </View>
                </View>
            </View>
        </ScrollView>
    }
}

export default IndexPage;
