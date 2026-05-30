import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable,
  Switch,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
} from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { SafeAreaView } from "react-native-safe-area-context";

const MOCK_NOTES = [
  {
    id: "1",
    title: "Project Ideas",
    content:
      "A collection of creative ideas for upcoming projects and features...",
    date: "May 12, 2026 • 10:30 AM",
    icon: "book",
    color: "#E8F5E9",
    iconColor: "#4CAF50",
  },
  {
    id: "2",
    title: "Daily Reflection",
    content: "Small steps every day lead to big changes over time.",
    date: "May 11, 2026 • 09:15 PM",
    icon: "lightbulb-outline",
    color: "#FFF3E0",
    iconColor: "#FF9800",
  },
  {
    id: "3",
    title: "Grocery List",
    content: "Milk, Bread, Eggs, Fruits, Chicken, Rice, Almonds, Oats...",
    date: "May 10, 2026 • 06:45 PM",
    icon: "format-list-bulleted",
    color: "#EDE7F6",
    iconColor: "#673AB7",
  },
  {
    id: "4",
    title: "Book To Read",
    content: "Atomic Habits by James Clear\nThe power of consistency.",
    date: "May 9, 2026 • 08:20 AM",
    icon: "book-open-outline",
    color: "#FFEBEE",
    iconColor: "#F44336",
  },
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("list");
  const [searchQuery, setSearchQuery] = useState("");

  const theme = {
    background: isDarkMode ? "#121212" : "#F4F6F8",
    surface: isDarkMode ? "#1C1C1C" : "#FFFFFF",
    textPrimary: isDarkMode ? "#F5F5F5" : "#1A1D1E",
    textSecondary: isDarkMode ? "#A0AAB2" : "#687782",
    border: isDarkMode ? "#2A2A2A" : "#EAECEF",
    primary: "#4A7C59",
    inputBg: isDarkMode ? "#252525" : "#EAECEF",
  };
  const NotesListScreen = () => {
    // @ts-ignore
    const renderNoteCard = ({ item }) => (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => setCurrentScreen("editor")}
      >
        <View
          style={[styles.cardIconContainer, { backgroundColor: item.color }]}
        >
          <MaterialCommunityIcons
            name={item.icon}
            size={26}
            color={item.iconColor}
          />
        </View>
        <View style={styles.cardContent}>
          <Text
            style={[styles.cardTitle, { color: theme.textPrimary }]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Text
            style={[styles.cardSnippet, { color: theme.textSecondary }]}
            numberOfLines={2}
          >
            {item.content}
          </Text>
          <View style={styles.dateContainer}>
            <Feather
              name="calendar"
              size={12}
              color={theme.textSecondary}
              style={{ marginRight: 4 }}
            />
            <Text style={[styles.cardDate, { color: theme.textSecondary }]}>
              {item.date}
            </Text>
          </View>
        </View>
        <View style={styles.cardActions}>
          <Feather
            name="star"
            size={20}
            color={theme.textSecondary}
            style={{ marginBottom: 16 }}
          />
          <Feather name="more-vertical" size={20} color={theme.textSecondary} />
        </View>
      </Pressable>
    );

    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.background }]}
      >
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
              Notes{" "}
              <MaterialCommunityIcons
                name="leaf"
                size={28}
                color={theme.primary}
              />
            </Text>
            <Text
              style={[styles.headerSubtitle, { color: theme.textSecondary }]}
            >
              Capture ideas, organize thoughts.
            </Text>
          </View>

          <View
            style={[styles.themeToggle, { backgroundColor: theme.inputBg }]}
          >
            <Feather
              name="sun"
              size={16}
              color={isDarkMode ? theme.textSecondary : theme.textPrimary}
              style={{ marginRight: 8 }}
            />
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: "#D1D1D1", true: "#4A7C59" }}
              thumbColor={"#FFFFFF"}
              ios_backgroundColor="#D1D1D1"
            />
            <Feather
              name="moon"
              size={16}
              color={isDarkMode ? theme.textPrimary : theme.textSecondary}
              style={{ marginLeft: 8 }}
            />
          </View>
        </View>

        <View
          style={[styles.searchContainer, { backgroundColor: theme.inputBg }]}
        >
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.textPrimary }]}
            placeholder="Search notes..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Feather name="sliders" size={20} color={theme.textSecondary} />
        </View>

        <FlatList
          data={MOCK_NOTES}
          keyExtractor={(item) => item.id}
          renderItem={renderNoteCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        <View
          style={[
            styles.bottomNav,
            { backgroundColor: theme.surface, shadowColor: theme.textPrimary },
          ]}
        >
          <Pressable style={styles.navItem}>
            <Ionicons name="journal" size={24} color={theme.primary} />
            <Text style={[styles.navText, { color: theme.primary }]}>
              Notes
            </Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Feather name="star" size={24} color={theme.textSecondary} />
            <Text style={[styles.navText, { color: theme.textSecondary }]}>
              Favorites
            </Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Feather name="trash-2" size={24} color={theme.textSecondary} />
            <Text style={[styles.navText, { color: theme.textSecondary }]}>
              Trash
            </Text>
          </Pressable>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.fab,
            {
              backgroundColor: theme.primary,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
          onPress={() => setCurrentScreen("editor")}
        >
          <Feather name="plus" size={30} color="#FFF" />
        </Pressable>
      </SafeAreaView>
    );
  };

  const NoteEditorScreen = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <StatusBar barStyle="light-content" />

        <ImageBackground
          source={{
            uri: "https://img.pikbest.com/photo/20240712/realistic-mountain-and-lake-beautiful-landscape-realistic-nature-view-ai-generated-image_10663526.jpg!bw800",
          }}
          style={styles.headerImage}
        >
          {/* Dark overlay for readability */}
          <View style={styles.imageOverlay} />

          <SafeAreaView style={styles.editorHeaderNav}>
            <Pressable
              style={({ pressed }) => [
                styles.iconButtonWrapper,
                { opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => setCurrentScreen("list")}
            >
              <Feather name="arrow-left" size={22} color="#FFF" />
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.saveButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={() => setCurrentScreen("list")}
            >
              <Text style={styles.saveButtonText}>
                Save <Feather name="check" size={16} color="#FFF" />
              </Text>
            </Pressable>
          </SafeAreaView>
        </ImageBackground>

        {/* Editor Body */}
        <KeyboardAvoidingView
          style={styles.keyboardAvoid}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View
            style={[styles.editorSheet, { backgroundColor: theme.surface }]}
          >
            {/* Sheet Handle */}
            <View style={styles.sheetHandleContainer}>
              <View
                style={[styles.sheetHandle, { backgroundColor: theme.border }]}
              />
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 100 }}
            >
              {/* Title Input */}
              <TextInput
                style={[
                  styles.titleInput,
                  { color: theme.textPrimary, borderBottomColor: theme.border },
                ]}
                placeholder="Note Title"
                placeholderTextColor={theme.textSecondary}
                value={title}
                onChangeText={setTitle}
              />

              {/* Formatting Toolbar */}
              <View
                style={[styles.toolbar, { backgroundColor: theme.inputBg }]}
              >
                <Pressable>
                  <Feather
                    name="bold"
                    size={20}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
                <Pressable>
                  <Feather
                    name="italic"
                    size={20}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
                <Pressable>
                  <Feather
                    name="underline"
                    size={20}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
                <View
                  style={[
                    styles.toolbarDivider,
                    { backgroundColor: theme.border },
                  ]}
                />
                <Pressable>
                  <Feather
                    name="list"
                    size={20}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
                <Pressable>
                  <MaterialCommunityIcons
                    name="format-list-checks"
                    size={24}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
                <Pressable>
                  <Feather
                    name="image"
                    size={20}
                    color={theme.textPrimary}
                    style={styles.toolbarIcon}
                  />
                </Pressable>
              </View>

              {/* Multiline Content Input */}
              <TextInput
                style={[styles.contentInput, { color: theme.textPrimary }]}
                placeholder="Start writing your note..."
                placeholderTextColor={theme.textSecondary}
                multiline
                textAlignVertical="top"
                value={content}
                onChangeText={setContent}
              />
            </ScrollView>

            <SafeAreaView>
              <View
                style={[
                  styles.bottomEditorToolbar,
                  {
                    backgroundColor: theme.surface,
                    borderTopColor: theme.border,
                  },
                ]}
              >
                <Pressable>
                  <Feather
                    name="aperture"
                    size={22}
                    color={theme.textSecondary}
                  />
                </Pressable>
                <Pressable>
                  <Feather name="tag" size={22} color={theme.textSecondary} />
                </Pressable>
                <Pressable>
                  <Feather
                    name="paperclip"
                    size={22}
                    color={theme.textSecondary}
                  />
                </Pressable>
                <Pressable>
                  <Feather name="trash-2" size={22} color="#F44336" />
                </Pressable>
              </View>
            </SafeAreaView>
          </View>
        </KeyboardAvoidingView>
      </View>
    );
  };

  return currentScreen === "list" ? <NotesListScreen /> : <NoteEditorScreen />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
  },
  themeToggle: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 24,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 24,
    marginVertical: 16,
    paddingHorizontal: 16,
    height: 54,
    borderRadius: 16,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  card: {
    flexDirection: "row",
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  cardSnippet: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardDate: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardActions: {
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 12,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    paddingBottom: Platform.OS === "ios" ? 34 : 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: "600",
  },
  fab: {
    position: "absolute",
    bottom: 100,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#4A7C59",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },

  // Screen 2 Styles
  headerImage: {
    width: "100%",
    height: 260,
    justifyContent: "flex-start",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  editorHeaderNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "android" ? 44 : 10,
  },
  iconButtonWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  saveButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  keyboardAvoid: {
    flex: 1,
  },
  editorSheet: {
    flex: 1,
    marginTop: -40,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  sheetHandleContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  sheetHandle: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
  },
  titleInput: {
    fontSize: 34,
    fontWeight: "bold",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 24,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 16,
    marginBottom: 24,
  },
  toolbarIcon: {
    marginHorizontal: 8,
  },
  toolbarDivider: {
    width: 1,
    height: 24,
    marginHorizontal: 8,
  },
  contentInput: {
    fontSize: 17,
    lineHeight: 28,
    minHeight: 300,
  },
  bottomEditorToolbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderTopWidth: 1,
  },
});
