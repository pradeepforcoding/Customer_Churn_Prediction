import React, { useState } from 'react';
import { 
  Form, Input, Select, Slider, Switch, Button, Card, Row, Col, 
  Steps, Divider, Space, Progress, Badge, Spin, Typography, message 
} from 'antd';
import { 
  UserOutlined, 
  SolutionOutlined, 
  CreditCardOutlined, 
  ProfileOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  InfoCircleOutlined,
  RocketOutlined,
  GiftOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { predictChurn } from '../utils/api';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const PredictChurn = () => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState(null);

  const onFinish = async (values) => {
    setLoading(true);
    setResult(null);
    setFormData(values);
    try {
      const response = await predictChurn(values);
      setResult(response.data);
      message.success("Prediction complete!");
    } catch (err) {
      message.error("Prediction failed. Please check your inputs.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generatePDFReport = () => {
    console.log("Generating PDF Report...");
    console.log("Result:", result);
    console.log("FormData:", formData);
    
    if (!result || !formData) {
      console.error("Result or FormData is missing");
      message.error("Prediction data not found. Please predict again.");
      return;
    }

    try {
      const doc = new jsPDF();
      const timestamp = new Date().toLocaleString();
      console.log("jsPDF instance created");
      
      // Header
      doc.setFillColor(230, 57, 70); // #e63946
      doc.rect(0, 0, 210, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text("CUSTOMER CHURN ANALYSIS", 15, 25);
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Official Report | Generated: ${timestamp}`, 15, 33);

      // Summary Section
      doc.setTextColor(30, 30, 45);
      doc.setFontSize(16);
      doc.text("Executive Summary", 15, 55);
      
      doc.setDrawColor(230, 57, 70);
      doc.line(15, 58, 200, 58);

      doc.setFontSize(12);
      doc.text(`Churn Probability: ${result.percentage}%`, 15, 70);
      doc.text(`Risk Level: ${result.risk_level}`, 15, 78);
      
      const statusMsg = result.risk_level === 'High' 
        ? "URGENT: This customer shows significant indicators of potential churn. Immediate retention intervention is recommended."
        : "STABLE: This customer shows low risk of churning. Maintain current service levels and explore loyalty expansion.";
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "italic");
      doc.text(doc.splitTextToSize(statusMsg, 180), 15, 88);

      // Customer Profile
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Customer Profile Data", 15, 110);
      
      const tableData = Object.entries(formData).map(([key, value]) => [
        key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
        value.toString()
      ]);

      console.log("Generating Customer Profile Table...");
      autoTable(doc, {
        startY: 115,
        head: [['Attribute', 'Value']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [230, 57, 70] },
        margin: { left: 15, right: 15 },
        styles: { fontSize: 9 }
      });

      // Strategy Recommendations
      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Strategic Recommendations", 15, finalY);
      
      console.log("Generating Recommendations Table...");
      const recommendations = result.risk_level === 'High' 
        ? [
            ["Loyalty Discount", "Apply a 25% retention discount for the next 6 months to reduce price sensitivity."],
            ["Contract Upgrade", "Incentivize migration to a 1 or 2 year contract with a hardware upgrade."],
            ["Priority Support", "Assign a dedicated account manager to resolve any pending technical issues."]
          ]
        : [
            ["Cross-Sell", "Promote premium add-ons like Online Security or Streaming Movies."],
            ["Referral Program", "Invite the customer to the 'Brand Ambassador' program for rewards."],
            ["Service Health", "Conduct a proactive service review to ensure continued satisfaction."]
          ];

      autoTable(doc, {
        startY: finalY + 5,
        head: [['Strategy', 'Action Plan']],
        body: recommendations,
        theme: 'grid',
        headStyles: { fillColor: [74, 144, 217] },
        styles: { fontSize: 9 }
      });

      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for(let i = 1; i <= pageCount; i++) {
          doc.setPage(i);
          doc.setFontSize(8);
          doc.setTextColor(150);
          doc.text("Confidential - Generated by CHURN AI Platform", 105, 285, { align: "center" });
          doc.text(`Page ${i} of ${pageCount}`, 190, 285, { align: "right" });
      }

      console.log("Saving PDF...");
      doc.save(`Churn_Report_${new Date().getTime()}.pdf`);
      message.success("Official report downloaded!");
    } catch (error) {
      console.error("PDF Generation Error:", error);
      message.error("Failed to generate PDF: " + error.message);
    }
  };

  const steps = [
    { title: 'Personal', icon: <UserOutlined /> },
    { title: 'Services', icon: <SolutionOutlined /> },
    { title: 'Subscription', icon: <ProfileOutlined /> },
    { title: 'Billing', icon: <CreditCardOutlined /> },
  ];

  const next = () => setCurrentStep(currentStep + 1);
  const prev = () => setCurrentStep(currentStep - 1);

  const renderRecommendation = (title, reason, action, icon, color) => (
    <Card 
      style={{ 
        marginBottom: 16, 
        borderLeft: `4px solid ${color}`,
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}
      bodyStyle={{ padding: '16px 20px' }}
    >
      <Space align="start">
        <div style={{ fontSize: 24, marginRight: 8 }}>{icon}</div>
        <div>
          <Title level={5} style={{ margin: 0, fontSize: '1rem' }}>{title}</Title>
          <Text type="secondary" style={{ fontSize: '0.85rem', display: 'block', marginBottom: 4 }}>
            <em>Why: {reason}</em>
          </Text>
          <Text style={{ fontSize: '0.9rem' }}>➤ {action}</Text>
        </div>
      </Space>
    </Card>
  );

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <Title level={2} style={{ fontWeight: 800, margin: 0 }}>Predict Customer Churn</Title>
        <Text type="secondary">Fill in the customer details to analyze their churn probability</Text>
      </div>

      <Steps 
        current={currentStep} 
        items={steps} 
        style={{ marginBottom: 40 }}
        onChange={setCurrentStep}
      />

      <Card className="premium-card" borderless>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            gender: 'Male',
            SeniorCitizen: 'No',
            Partner: 'No',
            Dependents: 'No',
            tenure: 12,
            PhoneService: 'Yes',
            MultipleLines: 'No',
            InternetService: 'Fiber optic',
            OnlineSecurity: 'No',
            OnlineBackup: 'No',
            DeviceProtection: 'No',
            TechSupport: 'No',
            StreamingTV: 'No',
            StreamingMovies: 'No',
            Contract: 'Month-to-month',
            PaperlessBilling: 'Yes',
            PaymentMethod: 'Electronic check',
            MonthlyCharges: 70,
            TotalCharges: 500,
          }}
        >
          {/* Step 0: Personal Info */}
          <div style={{ display: currentStep === 0 ? 'block' : 'none' }}>
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item name="gender" label="Gender" rules={[{ required: true }]}>
                  <Select size="large">
                    <Option value="Male">Male</Option>
                    <Option value="Female">Female</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="SeniorCitizen" label="Senior Citizen" rules={[{ required: true }]}>
                  <Select size="large">
                    <Option value="No">No</Option>
                    <Option value="Yes">Yes</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item name="Partner" label="Has Partner" rules={[{ required: true }]}>
                  <Select size="large">
                    <Option value="No">No</Option>
                    <Option value="Yes">Yes</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="Dependents" label="Has Dependents" rules={[{ required: true }]}>
                  <Select size="large">
                    <Option value="No">No</Option>
                    <Option value="Yes">Yes</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </div>

          {/* Step 1: Services */}
          <div style={{ display: currentStep === 1 ? 'block' : 'none' }}>
            <Row gutter={24}>
              <Col span={8}>
                <Form.Item name="PhoneService" label="Phone Service">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="MultipleLines" label="Multiple Lines">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No phone service">No phone service</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="InternetService" label="Internet Service">
                  <Select size="large">
                    <Option value="Fiber optic">Fiber optic</Option>
                    <Option value="DSL">DSL</Option>
                    <Option value="No">No</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={8}>
                <Form.Item name="OnlineSecurity" label="Online Security">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="OnlineBackup" label="Online Backup">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="DeviceProtection" label="Device Protection">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </div>

          {/* Step 2: Subscription */}
          <div style={{ display: currentStep === 2 ? 'block' : 'none' }}>
            <Row gutter={24}>
              <Col span={8}>
                <Form.Item name="TechSupport" label="Tech Support">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="StreamingTV" label="Streaming TV">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="StreamingMovies" label="Streaming Movies">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                    <Option value="No internet service">No internet service</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Form.Item name="Contract" label="Contract Type" rules={[{ required: true }]}>
              <Select size="large">
                <Option value="Month-to-month">Month-to-month</Option>
                <Option value="One year">One year</Option>
                <Option value="Two year">Two year</Option>
              </Select>
            </Form.Item>
            <Form.Item name="tenure" label="Tenure (Months)">
              <Slider min={0} max={72} marks={{ 0: '0m', 36: '3y', 72: '6y' }} />
            </Form.Item>
          </div>

          {/* Step 3: Billing */}
          <div style={{ display: currentStep === 3 ? 'block' : 'none' }}>
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item name="PaperlessBilling" label="Paperless Billing">
                  <Select size="large">
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="PaymentMethod" label="Payment Method">
                  <Select size="large">
                    <Option value="Electronic check">Electronic check</Option>
                    <Option value="Mailed check">Mailed check</Option>
                    <Option value="Bank transfer (automatic)">Bank transfer (automatic)</Option>
                    <Option value="Credit card (automatic)">Credit card (automatic)</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item name="MonthlyCharges" label="Monthly Charges ($)">
                  <Slider min={0} max={200} step={0.5} marks={{ 0: '$0', 100: '$100', 200: '$200' }} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="TotalCharges" label="Total Charges ($)">
                  <Slider min={0} max={10000} step={10} marks={{ 0: '$0', 5000: '$5k', 10000: '$10k' }} />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <Divider />

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {currentStep > 0 && (
              <Button style={{ margin: '0 8px' }} onClick={() => prev()} size="large">
                Previous
              </Button>
            )}
            {currentStep < steps.length - 1 && (
              <Button type="primary" onClick={() => next()} size="large">
                Next
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button 
                type="primary" 
                htmlType="submit" 
                size="large" 
                loading={loading}
                icon={<ThunderboltOutlined />}
                style={{ background: '#e63946', borderColor: '#e63946' }}
              >
                Predict Churn Risk
              </Button>
            )}
          </div>
        </Form>
      </Card>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            style={{ marginTop: 40 }}
          >
            <Card className="premium-card" borderless style={{ overflow: 'hidden' }}>
              <div style={{ 
                background: result.risk_level === 'High' ? 'linear-gradient(135deg, #e63946 0%, #ff6b6b 100%)' : 'linear-gradient(135deg, #2ecc71 0%, #a8e063 100%)',
                padding: '40px 20px',
                textAlign: 'center',
                color: 'white',
                margin: '-24px -24px 24px -24px'
              }}>
                <Title level={3} style={{ color: 'white', marginBottom: 24 }}>
                  {result.risk_level === 'High' ? '⚠️ High Risk Identified' : '✅ Customer Loyalty Confirmed'}
                </Title>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <Progress 
                    type="circle" 
                    percent={result.percentage} 
                    strokeColor="white" 
                    trailColor="rgba(255,255,255,0.2)"
                    strokeWidth={10}
                    format={(percent) => <span style={{ color: 'white', fontWeight: 800, fontSize: '24px' }}>{percent}%</span>}
                  />
                  <div style={{ marginTop: 16 }}>
                    <Badge 
                      count={`${result.risk_level} Risk`} 
                      style={{ 
                        backgroundColor: 'white', 
                        color: result.risk_level === 'High' ? '#e63946' : '#2ecc71',
                        fontWeight: 700,
                        padding: '0 20px',
                        height: 32,
                        lineHeight: '32px',
                        borderRadius: 16
                      }} 
                    />
                  </div>
                  <div style={{ marginTop: 24 }}>
                    <Button 
                      icon={<CreditCardOutlined />} 
                      onClick={generatePDFReport}
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.2)', 
                        color: 'white', 
                        border: '1px solid rgba(255,255,255,0.6)',
                        borderRadius: 8,
                        height: 40,
                        padding: '0 24px',
                        fontWeight: 600
                      }}
                      className="report-download-btn"
                    >
                      Download Official Report
                    </Button>
                  </div>
                </div>
              </div>

              <Row gutter={24}>
                <Col span={24}>
                  <Title level={4} style={{ marginBottom: 20 }}>Smart Recommendations</Title>
                  {result.risk_level === 'High' ? (
                    <>
                      {renderRecommendation(
                        "Offer Yearly Subscription Upgrade", 
                        "Customer is on a flexible contract with high churn probability.", 
                        "Provide 2 months free if they switch to a 2-year contract now.",
                        <RocketOutlined />,
                        "#e63946"
                      )}
                      {renderRecommendation(
                        "Technical Support Outreach", 
                        "Lack of active tech support is a common driver for this profile.", 
                        "Initiate a follow-up call to ensure all services are running smoothly.",
                        <PhoneOutlined />,
                        "#4a90d9"
                      )}
                      {renderRecommendation(
                        "Loyalty Perk Application", 
                        "High monthly charges detected relative to tenure.", 
                        "Apply a 15% discount for the next 3 months as a retention gesture.",
                        <GiftOutlined />,
                        "#f39c12"
                      )}
                    </>
                  ) : (
                    <>
                      {renderRecommendation(
                        "Maintain Regular Updates", 
                        "Customer is highly satisfied with the current service mix.", 
                        "No immediate changes needed. Continue monthly newsletters.",
                        <CheckCircleOutlined />,
                        "#2ecc71"
                      )}
                      {renderRecommendation(
                        "Upsell New Features", 
                        "Low churn risk makes this customer a good candidate for add-ons.", 
                        "Suggest premium content bundles or device protection upgrades.",
                        <InfoCircleOutlined />,
                        "#4a90d9"
                      )}
                    </>
                  )}
                </Col>
              </Row>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PredictChurn;
