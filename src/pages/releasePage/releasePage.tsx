import { View } from '@tarojs/components';
import Taro, { Component } from '@tarojs/taro'
import './releasePage.scss'
import Info,{ myInfoList } from '../InfoEditor/info'
import ReleaseItem from '../../components/ReleaseItem/ReleaseItem'


class releasePage extends Component<any,any> {
    constructor() {
        super();
        this.state = {
            myInfoList: myInfoList
        }
    }

    render() {
        //遍历myInfoList
        let infos
        if (Array.isArray(this.state.myInfoList) && this.state.myInfoList.length > 0) {
            infos = this.state.myInfoList.map((infoItem: Info) =>
                <ReleaseItem key={infoItem.postId} info={infoItem} />
            );
        }
        return <View className='columnBox'>
            {infos}
        </View>
    }
}

export default releasePage;
