import { View, Text, Picker } from '@tarojs/components';
import { AtDivider, AtInput, AtButton, AtTag, AtTextarea } from 'taro-ui'
import Taro, { Component } from '@tarojs/taro'
import Info, { info, infoList, preOption ,preTime} from '../InfoEditor/info'
import TaroRegionPicker from '../../components/RegionPicker/RegionPicker'
import SwitchGroup from '../../components/SwitchGroup/SwitchGroup'
import './InfoEditor2.scss'

/**当前Post的商铺配套 */
var mFacilities = new Map();
mFacilities.set('airConditioner', false)
mFacilities.set('parkingSpot', false)
mFacilities.set('gas', false)
mFacilities.set('network', false)
mFacilities.set('smokeSystem', false)
mFacilities.set('highVoltage', false)

/**当前Post的客流人群 */
var mCrowd = new Map();
mCrowd.set('peopleOfOffice', false)
mCrowd.set('peopleOfSchool', false)
mCrowd.set('resident', false)
mCrowd.set('tourist', false)
mCrowd.set('other', false)

/**当前Post的Picker属性数组 */
var mSelectors = new Map();
mSelectors.set('district', preOption)
mSelectors.set('address', preOption)
mSelectors.set('frontage', preOption)

class InfoEditor2 extends Component {
    constructor() {
        super();
    }

    state = {
        values: info,
        facilities: mFacilities,
        crowd: mCrowd,
        selector: ['餐饮', '美发', '美容', '医疗'],
        selectorChecked: '餐饮',
        title: '',
        description: ''
    }


    componentWillMount() {
        // console.log(this.$scope.getOpenerEventChannel())

        // 监听acceptDataFromOpenerPage事件，获取上一页面通过eventChannel传送到当前页面的数据
        // eventChannel.on('acceptDataFromOpenerPage', function (data) {
        //     console.log(data)
        // })
    }


    /**处理Picker事件 */
    onChange = propertyOfInfo => e => {
        let value = mSelectors.get(propertyOfInfo)[e.detail.value]
        info[propertyOfInfo] = value
        this.setState({ values: info })

        // 在小程序中，如果想改变 value 的值，需要 `return value` 从而改变输入框的当前值
        return value
    }


    /**处理Input事件 */
    onInput = propertyOfInfo => value => {
        info[propertyOfInfo] = value
        this.setState({ values: info })

        // 在小程序中，如果想改变 value 的值，需要 `return value` 从而改变输入框的当前值
        return value
    }

    /**设备Tag点击事件 */
    onEquipmentTagClick = event => {
        console.log(event)
        mFacilities.set(event.name, !event.active)
        this.setState({
            facilities: mFacilities
        })
    }

    /**人群Tag点击事件 */
    onCrowdTagClick = event => {
        mCrowd.set(event.name, !event.active)
        this.setState({
            crowd: mCrowd
        })
    }

    /**处理AtTextarea OnChange事件 */
    onTextAreaInput = propertyOfInfo => event => {
        info[propertyOfInfo] = event.target.value
        this.setState({ values: info })
    }
    onGetRegion(region,s) {
        // 参数region为选择的省市区
        info.district = [region,s]
    }

    //选择时间分区
    onTimeChange = index => e => {
        info.timeZone[index] = e.detail.value.split(':').map(Number)
        this.setState({ values: info })
    }

    render() {
        return <View className='columnBox backView'>
            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>商铺配套</Text>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox justifyContent-Space-Around MarginTop3'>
                        <AtTag className='secondaryText'
                            name='airConditioner'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('airConditioner')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >空调</AtTag>
                        <AtTag className='secondaryText'
                            name='parkingSpot'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('parkingSpot')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >停车位</AtTag>
                        <AtTag className='secondaryText'
                            name='gas'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('gas')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >天然气</AtTag>
                        <AtTag className='secondaryText'
                            name='network'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('network')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >网络</AtTag>
                        <AtTag className='secondaryText'
                            name='smokeSystem'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('smokeSystem')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >排烟</AtTag>
                        <AtTag className='secondaryText'
                            name='highVoltage'
                            type='primary'
                            size='small'
                            active={this.state.facilities.get('highVoltage')}
                            circle
                            onClick={this.onEquipmentTagClick.bind(this)}
                        >380V</AtTag>
                    </View>
                </View >
            </View >

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>客流人群</Text>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox justifyContent-Space-Around MarginTop3 '>
                        <AtTag className='secondaryText'
                            name='peopleOfOffice'
                            type='primary'
                            size='small'
                            active={this.state.crowd.get('peopleOfOffice')}
                            circle
                            onClick={this.onCrowdTagClick.bind(this)}
                        >办公人群</AtTag>
                        <AtTag className='secondaryText'
                            name='peopleOfSchool'
                            type='primary'
                            size='small'
                            active={this.state.crowd.get('peopleOfSchool')}
                            circle
                            onClick={this.onCrowdTagClick.bind(this)}
                        >学生人群</AtTag>
                        <AtTag className='secondaryText'
                            name='resident'
                            type='primary'
                            size='small'
                            active={this.state.crowd.get('resident')}
                            circle
                            onClick={this.onCrowdTagClick.bind(this)}
                        >居民人群</AtTag>
                        <AtTag className='secondaryText'
                            name='tourist'
                            type='primary'
                            size='small'
                            active={this.state.crowd.get('tourist')}
                            circle
                            onClick={this.onCrowdTagClick.bind(this)}
                        >旅游人群</AtTag>
                        <AtTag className='secondaryText'
                            name='other'
                            type='primary'
                            size='small'
                            active={this.state.crowd.get('other')}
                            circle
                            onClick={this.onCrowdTagClick.bind(this)}
                        >其他</AtTag>
                    </View>
                </View >
            </View >

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End'>
                    <Text className='Title'>位置信息</Text>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text className='Text'>所在区域</Text>
                            <TaroRegionPicker displayMode='All' placeholder='请选择' onGetRegion={this.onGetRegion.bind(this)} />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text className='Text'>商铺地址</Text>
                            <AtInput
                                className='textCenter'
                                name='value'
                                border={false}
                                type='text'
                                placeholder='请输入商铺地址'
                                onChange={this.onInput('address')}
                            />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3' />
                    <View className='flexBox fullWidth MarginTop3 Bottom'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text className='Text'>临街状态</Text>
                            <SwitchGroup leftText='是' rightText='否' onChange={(onLeft, textVal) => {
                                if (onLeft) {
                                    info.frontage = true
                                } else {
                                    info.frontage = false
                                }
                            }} />
                        </View>
                    </View>
                </View>
            </View>

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>附加信息</Text>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text className='Text'>起租期</Text>
                            <AtInput
                                className='textCenter'
                                name='value'
                                border={false}
                                type='text'
                                placeholder='请输入起租期'
                                onChange={this.onInput('periods')}
                            />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text className='Text'>开始时间</Text>
                                <Picker mode='time' className={this.state.values['timeZone'] == preTime ? 'pickerGray' : 'pickerBlack'} onChange={this.onTimeChange(0)}>
                                    <View className='picker'>
                                    {this.state.values._formattedTime(this.state.values.timeZone[0])}
                                    </View>
                                </Picker>
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text className='Text'>结束时间</Text>
                                <Picker mode='time' className={this.state.values['timeZone'] == preTime ? 'pickerGray' : 'pickerBlack'} onChange={this.onTimeChange(1)}>
                                    <View className='picker'>
                                        {this.state.values._formattedTime(this.state.values.timeZone[1])}
                                    </View>
                                </Picker>
                            </View>
                        </View>
                    </View>
                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text className='Text'>微信号</Text>
                            <AtInput
                                className='textCenter'
                                name='value'
                                border={false}
                                type='text'
                                placeholder='请输入微信号'
                                onChange={this.onInput('wechatId')}
                            />
                        </View>
                    </View>
                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text className='Text'>物业费（元/天）</Text>
                                <AtInput
                                    className='textCenter'
                                    name='value'
                                    border={false}
                                    type='text'
                                    placeholder='请输入'
                                    onChange={this.onInput('condoFee')}
                                />
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text className='Text'>水费（元/吨）</Text>
                                <AtInput
                                    className='textCenter'
                                    name='value'
                                    border={false}
                                    type='text'
                                    placeholder='请输入'
                                    onChange={this.onInput('waterRate')}
                                />
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='columnBox Equally alignItemsCenter'>
                            <Text className='Text'>电费（元/度）</Text>
                            <AtInput
                                name='value'
                                className='textCenter'
                                border={false}
                                type='text'
                                placeholder='请输入'
                                onChange={this.onInput('electricCharge')}
                            />
                        </View>

                    </View>

                </View>

            </View>

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End'>
                    <Text className='Title'>详细信息</Text>

                    <View className='dividerView MarginTop3' />

                    <View className='columnBox alignItemsCenter MarginTop3'>
                        <Text className='Text'>标题</Text>
                        <AtInput
                            className='textCenter'
                            name='value'
                            border={false}
                            type='text'
                            placeholder='请输入'
                            value={this.state.title}
                            onChange={this.onInput('title')}
                        />
                    </View>

                    <View className='dividerView MarginTop3' />


                    <View className='columnBox fullWidth  MarginTop3'>
                        <Text className='Title '>房屋描述</Text>
                        <View className='fullWidth MarginTop3'>
                            <AtTextarea
                                count={true}
                                value={this.state.description}
                                onChange={this.onTextAreaInput('description')}
                                maxLength={200}
                                placeholder='可描述商铺优点，周边的业态，人流信息，适合营业类型'
                                height={160}
                            />
                        </View>
                    </View>
                </View>
                <AtButton className='MarginTop10' type='primary' onClick={() => {
                    /**保存商铺配套数据 */
                    let equipmentOfShop: string[] = new Array()
                    mFacilities.forEach(function (value, key, map) {
                        if (value) {
                            equipmentOfShop.push(key)
                        }
                    });
                    info.equipmentOfShop = equipmentOfShop

                    /**保存客流人群数据 */
                    let typeOfPassenger: string[] = new Array()
                    mCrowd.forEach(function (value, key, map) {
                        if (value) {
                            typeOfPassenger.push(key)
                        }
                    });
                    info.typeOfPassenger = typeOfPassenger
                    info.postId = infoList.length
                    infoList.push(info)

                    var pages = Taro.getCurrentPages(); // 获取当前页面的页桢
                    console.log(pages)
                    console.log(JSON.stringify(info))
                    /*Taro.request({
                        url: 'http://localhost:8080/uploadArticle',
                        data: {
                            test: JSON.stringify(info)
                        },
                        header: {
                            'content-type': 'application/json'
                        },
                        method: 'POST'
                    })
                        .then(res => console.log(res.data))*/
                    Taro.navigateBack({ delta: 3 })
                }} >提交</AtButton>
            </View>


        </View>
    }
}

export default InfoEditor2;
