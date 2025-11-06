import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRegistration } from "@/contexts/RegistrationContext";

const months = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month, 0).getDate();
};

const getCurrentAge = (birthDate: Date) => {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

export default function EnterBirthdayScreen() {
  const router = useRouter();
  const { registrationData, updateRegistrationData } = useRegistration();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    registrationData.birthday || new Date(2003, 5, 4) // 4 tháng 6, 2003 như trong hình
  );

  const handleContinue = () => {
    if (selectedDate) {
      // Lưu ngày sinh vào registration context
      updateRegistrationData({ birthday: selectedDate });
      // Navigate to enter gender screen
      router.push("/enter-gender");
    }
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  const handleDateSelect = (day: number, month: number, year: number) => {
    setSelectedDate(new Date(year, month - 1, day));
    setShowDatePicker(false);
  };

  const formatDate = (date: Date) => {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day} tháng ${month}, ${year}`;
  };

  const currentDate = selectedDate || new Date(2003, 5, 4);
  const age = selectedDate ? getCurrentAge(selectedDate) : 22;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.title}>Ngày sinh của bạn là khi nào?</Text>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Chọn ngày sinh của bạn. Bạn luôn có thể đặt thông tin này ở chế độ riêng tư vào lúc khác.
        </Text>

        {/* Why Link */}
        <TouchableOpacity style={styles.whyLink}>
          <Text style={styles.whyLinkText}>
            Tại sao tôi cần cung cấp ngày sinh của mình?
          </Text>
        </TouchableOpacity>

        {/* Date Input Field */}
        <TouchableOpacity
          style={styles.dateInput}
          onPress={() => setShowDatePicker(true)}
          activeOpacity={0.7}
        >
          <View style={styles.dateInputContent}>
            <Text style={styles.dateInputLabel}>Ngày sinh ({age} tuổi)</Text>
            <Text style={styles.dateInputValue}>
              {selectedDate ? formatDate(selectedDate) : "Chọn ngày sinh"}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8A8D91" />
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Tiếp</Text>
        </TouchableOpacity>

        {/* Find Account Link */}
        <TouchableOpacity
          style={styles.findAccountLink}
          onPress={handleFindAccount}
          activeOpacity={0.7}
        >
          <Text style={styles.findAccountLinkText}>Tìm tài khoản của tôi</Text>
        </TouchableOpacity>
      </View>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setShowDatePicker(false)}
                style={styles.modalCancelButton}
              >
                <Text style={styles.modalCancelText}>Hủy</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Chọn ngày sinh</Text>
              <TouchableOpacity
                onPress={() => setShowDatePicker(false)}
                style={styles.modalDoneButton}
              >
                <Text style={styles.modalDoneText}>Xong</Text>
              </TouchableOpacity>
            </View>
            <DatePickerWheel
              initialDate={currentDate}
              onDateSelect={handleDateSelect}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

interface DatePickerWheelProps {
  initialDate: Date;
  onDateSelect: (day: number, month: number, year: number) => void;
}

function DatePickerWheel({ initialDate, onDateSelect }: DatePickerWheelProps) {
  const [selectedDay, setSelectedDay] = useState(initialDate.getDate());
  const [selectedMonth, setSelectedMonth] = useState(initialDate.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(initialDate.getFullYear());

  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 100;
  const years = Array.from({ length: 101 }, (_, i) => startYear + i);
  const days = Array.from(
    { length: getDaysInMonth(selectedMonth, selectedYear) },
    (_, i) => i + 1
  );

  const handleDayChange = (day: number) => {
    setSelectedDay(day);
    onDateSelect(day, selectedMonth, selectedYear);
  };

  const handleMonthChange = (month: number) => {
    setSelectedMonth(month);
    const maxDays = getDaysInMonth(month, selectedYear);
    if (selectedDay > maxDays) {
      setSelectedDay(maxDays);
      onDateSelect(maxDays, month, selectedYear);
    } else {
      onDateSelect(selectedDay, month, selectedYear);
    }
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    const maxDays = getDaysInMonth(selectedMonth, year);
    if (selectedDay > maxDays) {
      setSelectedDay(maxDays);
      onDateSelect(maxDays, selectedMonth, year);
    } else {
      onDateSelect(selectedDay, selectedMonth, year);
    }
  };

  return (
    <View style={styles.pickerContainer}>
      <ScrollView
        style={styles.pickerColumn}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.pickerContent}
      >
        {days.map((day) => (
          <TouchableOpacity
            key={day}
            style={[
              styles.pickerItem,
              selectedDay === day && styles.pickerItemSelected,
            ]}
            onPress={() => handleDayChange(day)}
          >
            <Text
              style={[
                styles.pickerItemText,
                selectedDay === day && styles.pickerItemTextSelected,
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView
        style={styles.pickerColumn}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.pickerContent}
      >
        {months.map((month, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.pickerItem,
              selectedMonth === index + 1 && styles.pickerItemSelected,
            ]}
            onPress={() => handleMonthChange(index + 1)}
          >
            <Text
              style={[
                styles.pickerItemText,
                selectedMonth === index + 1 && styles.pickerItemTextSelected,
              ]}
            >
              {month}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView
        style={styles.pickerColumn}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.pickerContent}
      >
        {years.map((year) => (
          <TouchableOpacity
            key={year}
            style={[
              styles.pickerItem,
              selectedYear === year && styles.pickerItemSelected,
            ]}
            onPress={() => handleYearChange(year)}
          >
            <Text
              style={[
                styles.pickerItemText,
                selectedYear === year && styles.pickerItemTextSelected,
              ]}
            >
              {year}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#000000",
    marginTop: 8,
    marginBottom: 16,
  },
  instructions: {
    fontSize: 16,
    color: "#000000",
    marginBottom: 12,
    lineHeight: 24,
  },
  whyLink: {
    marginBottom: 32,
  },
  whyLinkText: {
    fontSize: 16,
    color: "#00A5FF",
    fontWeight: "500",
  },
  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 80,
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 32,
    backgroundColor: "#FFFFFF",
  },
  dateInputContent: {
    flex: 1,
  },
  dateInputLabel: {
    fontSize: 14,
    color: "#8A8D91",
    marginBottom: 4,
  },
  dateInputValue: {
    fontSize: 16,
    color: "#000000",
    fontWeight: "500",
  },
  continueButton: {
    backgroundColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  findAccountLink: {
    alignItems: "center",
    justifyContent: "center",
  },
  findAccountLinkText: {
    color: "#00A5FF",
    fontSize: 16,
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6EB",
  },
  modalCancelButton: {
    paddingVertical: 8,
  },
  modalCancelText: {
    fontSize: 16,
    color: "#65676B",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000000",
  },
  modalDoneButton: {
    paddingVertical: 8,
  },
  modalDoneText: {
    fontSize: 16,
    color: "#00A5FF",
    fontWeight: "600",
  },
  pickerContainer: {
    flexDirection: "row",
    height: 300,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  pickerColumn: {
    flex: 1,
  },
  pickerContent: {
    paddingVertical: 100,
  },
  pickerItem: {
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  pickerItemSelected: {
    backgroundColor: "#E7F3FF",
  },
  pickerItemText: {
    fontSize: 18,
    color: "#65676B",
  },
  pickerItemTextSelected: {
    fontSize: 20,
    color: "#00A5FF",
    fontWeight: "600",
  },
});
