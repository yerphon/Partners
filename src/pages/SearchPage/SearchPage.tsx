import { View, Input, Text } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './SearchPage.scss'

class SearchPage extends Component<any, any> {
    render() {
        return (
            <View className='rowBox fullWidth searchBarView'>
                <View className='rowBox fullWidth searchBar'>
                    {/*搜索图标*/}
                    <View className='rowBox fullWidth searchIcon'>
                        <View className='at-icon at-icon-search'></View>
                    </View>
                    {/*搜索输入框*/}
                    <Input className='searchInput' type='text' focus={true} placeholder={this.state.searchViewValue} maxLength={10} />
                </View>
                {/*地区选择按钮*/}
                <View className='rowBox fullWidth searchPlace alignItemsCenter justifyContent-Center' onClick={() => {
                        Taro.navigateBack({
                            delta:1
                        })
                    }}>
                    <Text style='font-size:15px;' >取消</Text>
                </View>
            </View>
        )
    }
}

export default SearchPage;