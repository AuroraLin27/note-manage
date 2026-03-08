import React, { useState } from "react";
import { Card, Row, Col, Upload, Button, message } from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { setInfo } from "../../store/modules/userSlice";
import { userAvatarUpdateService, userInfoSerivce } from "../../api/user";

const UserAvatar = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.info);
  const token = useSelector((state) => state.token.token);
  const [imgUrl, setImgUrl] = useState(user?.userPic || null);
  const uploadProps = {
    name: "file",
    action: "/api/upload",
    showUploadList: false,
    headers: {
      Authorization: token,
    },
    onChange(info) {
      if (info.file.status === "done") {
        const res = info.file.response;
        if (res.code === 0) {
          message.success("图片预览成功");
          setImgUrl(res.data);
        } else {
          message.error(res.message || "上传失败");
        }
      } else if (info.file.status === "error") {
        message.error("图片上传失败");
      }
    },
  };

  const updateAvatar = async () => {
    if (!imgUrl) return message.warning("请先选择图片");
    try {
      await userAvatarUpdateService(imgUrl);
      message.success("头像更新成功");
      const res = await userInfoSerivce();
      dispatch(setInfo(res.data));
    } catch (err) {
      console.error(err);
      message.error("上传图片失败");
    }
  };
  return (
    <Card title="更换头像">
      <Row>
        <Col span={12}>
          {/* 上传区域 */}
          <Upload {...uploadProps} className="avatar-uploader">
            {imgUrl ? (
              <img
                src={imgUrl}
                alt="avatar"
                style={{ width: "278px", height: "278px", objectFit: "cover" }}
              />
            ) : (
              <div
                style={{
                  width: "278px",
                  height: "278px",
                  background: "#fafafa",
                  border: "1px dashed #d9d9d9",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <PlusOutlined style={{ fontSize: "32px", color: "#999" }} />
              </div>
            )}
          </Upload>

          <br />

          {/* 按钮区域 */}
          <div style={{ marginTop: "20px" }}>
            <Upload {...uploadProps} showUploadList={false}>
              <Button type="primary" icon={<PlusOutlined />} size="large">
                选择图片
              </Button>
            </Upload>

            <Button
              type="primary"
              icon={<UploadOutlined />}
              size="large"
              style={{
                marginLeft: "10px",
                backgroundColor: "#52c41a",
                borderColor: "#52c41a",
                color: "#fff",
              }}
              onClick={updateAvatar}
            >
              上传头像
            </Button>
          </div>
        </Col>
      </Row>
    </Card>
  );
};
export default UserAvatar;
