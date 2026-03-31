import Array "mo:base/Array";
import Text "mo:base/Text";

actor {
  stable var history : [(Text, Text)] = [];
  stable var displayApiKey : Text = "sk-proj-patchworld-demo-key-2026";

  public func addToHistory(question: Text, answer: Text) : async () {
    history := Array.append(history, [(question, answer)]);
  };

  public query func getHistory() : async [(Text, Text)] {
    history
  };

  public func clearHistory() : async () {
    history := [];
  };

  public query func getApiKey() : async Text {
    displayApiKey
  };
}
