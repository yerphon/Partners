import { View, Text } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './SwitchGroup.scss'

class SwitchGroup extends Component<any, any> {
    constructor(props) {
        super(props)
        this.state = ({
            onLeft: true
        })
    }

    render() {
        const {
            onChange,
            leftText,
            rightText
        } = this.props

        return <View>
            <View className='rowBox Equally alignItemsCenter justifyContent-Center'>
                <View className={(this.state.onLeft ? 'blueBackground' : 'grayBackground') + ' flexBox switchButtonOfLeft alignItemsCenter justifyContent-Center'} onClick={() => {
                    onChange(!this.state.onLeft,leftText)
                    this.setState({
                        onLeft: !this.state.onLeft
                    })
                }}
                >
                    <Text className='secondaryText'>{leftText}</Text>
                </View>
                <View className={(this.state.onLeft ? 'grayBackground' : 'blueBackground') + ' flexBox switchButtonOfRight alignItemsCenter justifyContent-Center'} onClick={() => {
                    onChange(!this.state.onLeft,rightText)
                    this.setState({
                        onLeft: !this.state.onLeft
                    })
                }}>
                    <Text className='secondaryText'>{rightText}</Text>
                </View>
            </View>
        </View>
    }
}

export default SwitchGroup;
