import { getFileInfo } from "@tarojs/taro";
import page_home_banner_1 from '../../static/images/page_home_banner_1.png'

export const preOption = '请选择'
export const preInput = '请输入'
export const preCondition = '不限'
export const preTime = [[0, 0], [0, 0]]


export default class Info {
    /**Post Id */
    postId: number;
    /**商铺头像地址 */
    profileUrl: string = '';
    /**商铺类型*/
    typeOfStore: string = preOption;
    /**商铺性质*/
    natureOfStore: string = preOption;
    /**楼层*/
    floor: number;
    /**建筑面积*/
    area: number;
    /**面宽*/
    faceWidth: number;
    /**层高*/
    floorHeight: number;
    /**进深*/
    depth: number;
    /**经营状态*/
    stateOfBusiness: string = preOption;
    /**经营行业*/
    industryOfBusiness: string = preOption;
    /**租金 */
    rental: number;
    /**付款方式 */
    payment: [number, number] = [0, 0];
    /**姓氏 */
    firstName: string;
    /**性别 */
    sex: string = '男';
    /**身份 1*/
    status: string;
    /**手机号 1*/
    phoneNumber: number;

    //InfoEditor2
    /**商铺配套 */
    equipmentOfShop: string[];
    /**客户人群 */
    typeOfPassenger: string[];
    /**所在区域 */
    district: [string,string[]] = [preOption,['广东省','深圳市','宝安区']];
    /**商铺地址 */
    address: string = preOption;
    /**临街状态 */
    frontage: boolean;
    /**起租期 */
    periods: number;
    /**时间分区 */
    timeZone: number[][] = preTime;
    /** 解析格式（[[02,00],[]]解析为02:00）*/
    public _formattedTimeZone() :string{
        return this._formattedTime(this.timeZone[0]) + ' - ' + this._formattedTime(this.timeZone[1]);
    }
    /** 解析格式（[02,00]解析为02:00）*/
    public _formattedTime(time: number[]): string {
        return (time[0] > 9 ? time[0] : '0' + time[0]) + ':' + (time[1] > 9 ? time[1] : '0' + time[1]);
    }
    /**微信号 */
    wechatID: string;
    /**物业费 */
    condoFee: number;
    /**水费 */
    waterRate: number;
    /**电费 */
    electricCharge: number;
    /**标题*/
    title: string;
    /**详细信息*/
    description: string;
}


/**默认Info */
let preInfo = new Info()
preInfo.postId = 0
preInfo.profileUrl = page_home_banner_1
preInfo.typeOfStore = '商业街商铺'
preInfo.natureOfStore = '商铺新房'
preInfo.floor = 1
preInfo.area = 120
preInfo.faceWidth = 10
preInfo.floorHeight = 10
preInfo.depth = 10
preInfo.stateOfBusiness = '经营中'
preInfo.industryOfBusiness = '餐饮'
preInfo.rental = 3500
preInfo.payment = [1, 3]
preInfo.firstName = '尹'
preInfo.sex = '男'
preInfo.status = '个人'
preInfo.phoneNumber = 13923193214

preInfo.equipmentOfShop = ['空调', '停车位']
preInfo.typeOfPassenger = ['学生人群', '居民人群']
preInfo.address = '仲恺高新区'
preInfo.frontage = true
preInfo.periods = 3
preInfo.timeZone = [[6, 0], [22, 0]]
preInfo.wechatID = 'BruceForte'
preInfo.condoFee = 200
preInfo.waterRate = 6
preInfo.electricCharge = 1.5
preInfo.title = '房东直租！清湖旺铺拐角双向门富士康宿舍！小区出入口！'
preInfo.description = '1.本店位于福田区燕南路主干道上，临近1号线科学馆站和2号线燕南站两个地铁站。\n2.店铺周边以写字楼和住宅小区为主，上班族多，客流量很旺。\n3.店铺面积40平米，直接与业主方签订合约，租金14500元/月（旁边店铺多在二房东手上租的，月租2万元），公司物业，管理规范。 \n4.店铺可以明火，具备排烟，通上下水，目前我经营了2年水果店，还在经营中，生意稳定。\n5.因为本人年纪大了，每天晚上熬夜守店，去批发市场拿货太累，身体吃不消，所以才转让。\n6.欢迎实地考察，整转空转都可以，转让费可谈。 '

function getInfo() {
    return preInfo
}


/**用来保存当前页面的输入信息 */
export let info = new Info();

/**用来保存当前的商铺列表 */
export let infoList = new Array();
export let myInfoList = new Array();
infoList.push(getInfo())
infoList.push(getInfo())
infoList.push(getInfo())
myInfoList.push(infoList[0])
myInfoList.push(infoList[1])
myInfoList.push(infoList[2])

/**默认Info */
let preInfo1 = new Info()
preInfo1.postId = 0
preInfo1.profileUrl = page_home_banner_1
preInfo1.typeOfStore = '商业街商铺'
preInfo1.natureOfStore = '商铺新房'
preInfo1.floor = 1
preInfo1.area = 120
preInfo1.faceWidth = 10
preInfo1.floorHeight = 10
preInfo1.depth = 10
preInfo1.stateOfBusiness = '经营中'
preInfo1.industryOfBusiness = '餐饮'
preInfo1.rental = 1500
preInfo1.payment = [1, 2]
preInfo1.firstName = '尹'
preInfo1.sex = '男'
preInfo1.status = '个人'
preInfo1.phoneNumber = 13923193214

preInfo1.equipmentOfShop = ['空调', '停车位']
preInfo1.typeOfPassenger = ['学生人群', '居民人群']
preInfo1.address = '仲恺高新区'
preInfo1.frontage = true
preInfo1.periods = 1
preInfo1.timeZone = [[6, 0], [22, 0]]
preInfo1.wechatID = 'BruceForte'
preInfo1.condoFee = 200
preInfo1.waterRate = 6
preInfo1.electricCharge = 1.5
preInfo1.title = '房东直租！清湖旺铺拐角双向门富士康宿舍！小区出入口！'
preInfo1.description = '1.本店位于福田区燕南路主干道上，临近1号线科学馆站和2号线燕南站两个地铁站。\n2.店铺周边以写字楼和住宅小区为主，上班族多，客流量很旺。\n3.店铺面积40平米，直接与业主方签订合约，租金14500元/月（旁边店铺多在二房东手上租的，月租2万元），公司物业，管理规范。 \n4.店铺可以明火，具备排烟，通上下水，目前我经营了2年水果店，还在经营中，生意稳定。\n5.因为本人年纪大了，每天晚上熬夜守店，去批发市场拿货太累，身体吃不消，所以才转让。\n6.欢迎实地考察，整转空转都可以，转让费可谈。 '


preInfo1.district[1][2]='南山区'
infoList.push(preInfo1)
infoList.push(preInfo1)
console.log('执行info.ts')