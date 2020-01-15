import { View, Text, Picker, Image } from '@tarojs/components';
import { AtDivider, AtInput, AtButton } from 'taro-ui'
import Taro, { Component } from '@tarojs/taro'
import SwitchGroup from '../../components/SwitchGroup/SwitchGroup'
import './InfoEditor.scss'
import Info, { info, preOption } from './info'

/**当前页面的属性数组 */
var mSelectors = new Map();

mSelectors.set('typeOfStore', ['商业街商铺', '写字楼配套', '社区底商', '临街门面', '档口摊位', '购物百货中心', '其他']);
mSelectors.set('natureOfStore', ['商铺新房', '二手商铺'])
mSelectors.set('stateOfBusiness', ['经营中', '空置中'])
mSelectors.set('industryOfBusiness', ['餐饮'])


class InfoEditor extends Component<any, any> {
    constructor(props) {
        super(props)
        this.state = ({
            selectors: mSelectors,
            values: info,
            firstName: '',
            tempFilePaths: ''
        })
    }


    static options = {
        addGlobalClass: true
    }

    /**处理Input事件 */
    onInput = propertyOfInfo => value => {
        info[propertyOfInfo] = value
        this.setState({ values: info })

        // 在小程序中，如果想改变 value 的值，需要 `return value` 从而改变输入框的当前值
        return value
    }

    /**处理Picker事件 */
    onChange = propertyOfInfo => e => {
        let value = mSelectors.get(propertyOfInfo)[e.detail.value]
        info[propertyOfInfo] = value
        this.setState({ values: info })

        // 在小程序中，如果想改变 value 的值，需要 `return value` 从而改变输入框的当前值
        return value
    }

    render() {
        return <View className='columnBox backView'>
            <View className='flexBox noticeView alignItemsCenter justifyContent-Center'>
                <View className='at-icon at-icon-bell'></View>
                <Text className='noticeText End'>您今天还可以免费发帖1条，本月还可免费发帖3条。</Text>
            </View>

            <View className='uploadPhoto' onClick={() => {
                Taro.chooseImage({
                    count: 1,
                    sizeType: ['original', 'compressed'],
                    sourceType: ['album', 'camera'],
                    success: (res) => {
                        // tempFilePath可以作为img标签的src属性显示图片
                        info.profileUrl = res.tempFilePaths[0]
                        this.setState({
                            tempFilePaths: res.tempFilePaths,
                            values: info,
                        })
                    }
                })
            }} >
                <View className='flexBox circleView Center alignItemsCenter justifyContent-Center'>
                    <Image className={Object.keys(this.state.tempFilePaths).length == 0 ? 'View-hidden' : 'View-inline circleImg fullHeight'}
                        src={this.state.tempFilePaths}
                        mode='widthFix'
                    />
                    <View className={Object.keys(this.state.tempFilePaths).length == 0 ? 'View-inline' : 'View-hidden'}>
                        <View className='at-icon at-icon-camera' />
                        <Text className='Text'>上传照片</Text>
                    </View>
                </View>
            </View>

            <View className='whiteView'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>基本信息</Text>
                    <View className='dividerView MarginTop3 ' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text>商铺类型</Text>
                                <Picker mode='selector' range={mSelectors.get('typeOfStore')} className={this.state.values['typeOfStore'] == preOption ? 'pickerGray' : 'pickerBlack'} onChange={this.onChange('typeOfStore')}>
                                    <Text>{this.state.values['typeOfStore']}</Text>
                                </Picker>
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='columnBox Equally alignItemsCenter'>
                            <Text>商铺性质</Text>
                            <Picker mode='selector' range={mSelectors.get('natureOfStore')} className={this.state.values['natureOfStore'] == preOption ? 'pickerGray' : 'pickerBlack'} onChange={this.onChange('natureOfStore')}>
                                <Text>{this.state.values['natureOfStore']}</Text>
                            </Picker>
                        </View>

                    </View>
                    <View className='dividerView MarginTop3 ' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>楼层</Text>
                            <AtInput
                                className='textCenter'
                                placeholder='请填写'
                                name='value'
                                border={false}
                                type='number'
                                maxLength='3'
                                onChange={this.onInput('floor')}
                            />
                        </View>
                    </View>
                    <View className='dividerView MarginTop3 ' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>建筑面积</Text>
                            <AtInput
                                name='value'
                                border={false}
                                type='number'
                                className='textCenter'
                                placeholder='请填写'
                                onChange={this.onInput('area')}
                            />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text>面宽</Text>
                                <AtInput
                                    name='value'
                                    border={false}
                                    type='number'
                                    className='textCenter'
                                    placeholder='请填写'
                                    onChange={this.onInput('faceWidth')}
                                />
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='rowBox Equally alignItemsCenter'>
                            <View className='columnBox alignItemsCenter fullWidth'>
                                <Text>层高</Text>
                                <AtInput
                                    name='value'
                                    border={false}
                                    type='number'
                                    className='textCenter'
                                    placeholder='请填写'
                                    onChange={this.onInput('floorHeight')}
                                />
                            </View>
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='columnBox Equally alignItemsCenter'>
                            <Text>进深</Text>
                            <AtInput
                                name='value'
                                border={false}
                                type='number'
                                className='textCenter'
                                placeholder='请填写'
                                onChange={this.onInput('depth')}
                            />
                        </View>

                    </View>
                    <View className='dividerView MarginTop3 ' />


                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter' >
                            <Text>经营状态</Text>
                            <Picker mode='selector' range={mSelectors.get('stateOfBusiness')} className={this.state.values['stateOfBusiness'] == preOption ? 'pickerGray' : 'pickerBlack'} onChange={this.onChange('stateOfBusiness')}>
                                <Text>{this.state.values['stateOfBusiness']}</Text>
                            </Picker>
                        </View>
                    </View>
                    <View className='dividerView MarginTop3 ' />

                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>经营行业</Text>
                            <Picker mode='selector' range={mSelectors.get('industryOfBusiness')} className={this.state.values['industryOfBusiness'] == preOption ? 'pickerGray' : 'pickerBlack'} onChange={this.onChange('industryOfBusiness')}>
                                <Text>{this.state.values['industryOfBusiness']}</Text>
                            </Picker>
                        </View>
                    </View>

                </View>

            </View>

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>租金详情</Text>
                    <View className='dividerView MarginTop3 ' />
                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>租金</Text>
                            <AtInput
                                name='value'
                                border={false}
                                type='number'
                                className='textCenter'
                                placeholder='请填写'
                                onChange={this.onInput('rental')}
                            />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3 ' />
                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>付款方式</Text>
                            <View className='rowBox alignItemsCenter'>
                                <Text>押</Text>
                                <AtInput
                                    name='value'
                                    border={false}
                                    type='number'
                                    className='textCenter'
                                    placeholder='请填写'
                                    onChange={value => {
                                        info.payment[0] = value
                                        this.setState({ values: info })
                                        return value
                                    }}
                                />
                                <Text>月</Text>
                            </View> <View className='rowBox alignItemsCenter'>
                                <Text>付</Text>
                                <AtInput
                                    name='value'
                                    border={false}
                                    type='number'
                                    className='textCenter'
                                    placeholder='请填写'
                                    onChange={value => {
                                        info.payment[1] = value
                                        this.setState({ values: info })
                                        return value
                                    }}
                                />
                                <Text>月</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            <View className='whiteView MarginTop3'>
                <View className='columnBox MarginTop3 Start End Bottom'>
                    <Text className='Title'>联系人</Text>
                    <View className='dividerView MarginTop3 ' />
                    <View className='rowBox fullWidth MarginTop3'>
                        <View className='rowBox Equally alignItemsCenter'>
                            <AtInput
                                name='value'
                                border={false}
                                className='textCenter'
                                type='text'
                                placeholder='输入你的姓氏'
                                onChange={this.onInput('firstName')}
                            />
                            <View className='upRightDivider holdRight' />
                        </View>

                        <View className='rowBox Equally alignItemsCenter justifyContent-Center'>
                            <SwitchGroup leftText='先生' rightText='女士' onChange={onLeft => {
                                console.log('onChange ' + onLeft)
                                if (onLeft) {
                                    info.sex = '男'
                                } else {
                                    info.sex = '女'
                                }
                            }} />
                        </View>
                    </View>

                    <View className='dividerView MarginTop3 ' />

                    <View className='flexBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>身份</Text>
                            <View className='rowBox alignItemsCenter justifyContent-Center MarginTop3'>
                                <SwitchGroup leftText='中介' rightText='个人' onChange={(onLeft, textVal) => {
                                    if (onLeft) {
                                        info.status = textVal
                                    } else {
                                        info.status = textVal
                                    }
                                }} />
                            </View>
                        </View>
                    </View>
                    <View className='dividerView MarginTop3 ' />

                    <View className='flexBox fullWidth MarginTop3'>
                        <View className='columnBox Center alignItemsCenter'>
                            <Text>手机号</Text>
                            <AtInput
                                name='value'
                                border={false}
                                type='text'
                                className='textCenter'
                                placeholder='输入你的手机号'
                                onChange={this.onInput('phoneNumber')}
                            />
                        </View>
                    </View>
                </View>
            </View>

            <AtButton className='MarginTop3' type='primary' onClick={() => {
                console.log(info)
                Taro.navigateTo({
                    url: '/pages/InfoEditor2/InfoEditor2'
                    // success: function(res){
                    //     // 通过eventChannel向被打开页面传送数据
                    //     res.eventChannel.emit('acceptDataFromOpenerPage', { data: 'test' })
                    //     console.log(res)
                    // }
                })
            }} >下一步</AtButton>
        </View >
    }
}

export default InfoEditor;
